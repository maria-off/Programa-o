/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Heart, 
  Sparkles, 
  CheckCircle, 
  X, 
  Loader2, 
  Lightbulb, 
  Coins, 
  Smile, 
  Info,
  Flame,
  Bot
} from 'lucide-react';
import { Challenge, Lesson, Mascot } from '../types';
import MascotVisual from './MascotVisual';

interface LessonViewProps {
  lesson: Lesson;
  challenges: Challenge[];
  activeMascot: Mascot;
  onFinishLesson: (earnedXp: number, earnedCoins: number, heartsLeft: number) => void;
  onExitLesson: () => void;
  userCoins: number;
  soundEnabled?: boolean;
  onDeductCoins?: (amount: number) => void;
}

export default function LessonView({
  lesson,
  challenges,
  activeMascot,
  onFinishLesson,
  onExitLesson,
  userCoins,
  soundEnabled = true,
  onDeductCoins
}: LessonViewProps) {
  const [currentStep, setCurrentStep] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string | string[] | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [isCorrectOutput, setIsCorrectOutput] = useState(false);
  const [hearts, setHearts] = useState(5);
  
  // Custom states for elegant flow
  const [isCompletedState, setIsCompletedState] = useState(false);
  const [localRefillMessage, setLocalRefillMessage] = useState<{ text: string, type: 'success' | 'error' } | null>(null);

  // AI assist state
  const [isFetchExplanationLoader, setIsFetchExplanationLoader] = useState(false);
  const [aiExplanationText, setAiExplanationText] = useState<string | null>(null);

  // Drag order selected order state (used for 'drag_order' challenge)
  const [composedOrder, setComposedOrder] = useState<string[]>([]);

  // Local helper variables
  const currentChallenge = challenges[currentStep];

  // Elegant synth sounds using browser Web Audio API
  const playSuccessSound = () => {
    if (!soundEnabled) return;
    try {
      const audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      
      const now = audioCtx.currentTime;
      osc.type = "sine";
      
      // Joyful high-pitched ascending chord arpeggio
      osc.frequency.setValueAtTime(392.00, now); // G5
      osc.frequency.setValueAtTime(523.25, now + 0.08); // C6
      
      gain.gain.setValueAtTime(0.12, now);
      gain.gain.exponentialRampToValueAtTime(0.01, now + 0.35);
      
      osc.start(now);
      osc.stop(now + 0.35);
    } catch (e) {
      console.warn("AudioContext blocked or not supported", e);
    }
  };

  const playErrorSound = () => {
    if (!soundEnabled) return;
    try {
      const audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      
      const now = audioCtx.currentTime;
      osc.type = "triangle";
      
      // Decrescendo lower tone warning
      osc.frequency.setValueAtTime(146.83, now); // D3
      osc.frequency.setValueAtTime(110.00, now + 0.12); // A2
      
      gain.gain.setValueAtTime(0.12, now);
      gain.gain.exponentialRampToValueAtTime(0.01, now + 0.35);
      
      osc.start(now);
      osc.stop(now + 0.35);
    } catch (e) {
      console.warn("AudioContext blocked or not supported", e);
    }
  };

  const playCelebrationSound = () => {
    if (!soundEnabled) return;
    try {
      const audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.type = "sine";
      
      const now = audioCtx.currentTime;
      osc.frequency.setValueAtTime(261.63, now); // C4
      osc.frequency.setValueAtTime(329.63, now + 0.1); // E4
      osc.frequency.setValueAtTime(392.00, now + 0.2); // G4
      osc.frequency.setValueAtTime(523.25, now + 0.3); // C5
      osc.frequency.setValueAtTime(659.25, now + 0.44); // E5
      
      gain.gain.setValueAtTime(0.15, now);
      gain.gain.exponentialRampToValueAtTime(0.01, now + 0.9);
      
      osc.start(now);
      osc.stop(now + 0.9);
    } catch (e) {
      console.warn("AudioContext blocked or not supported", e);
    }
  };

  useEffect(() => {
    // Reset selection state whenever we advance the step index
    setSelectedAnswer(null);
    setComposedOrder([]);
    setIsAnswered(false);
    setAiExplanationText(null);
  }, [currentStep]);

  if (!currentChallenge) {
    // Safety guard in case exercises list is blank
    return (
      <div className="flex flex-col items-center justify-center p-8 h-80 text-center">
        <p className="text-slate-500 font-bold mb-4">Nenhum exercício disponível nesta lição.</p>
        <button onClick={onExitLesson} className="bg-slate-200 px-4 py-2 rounded-xl text-xs font-bold text-slate-700">Voltar</button>
      </div>
    );
  }

  // celebration or motivation expressions
  const getMascotExpression = () => {
    if (isAnswered) {
      return isCorrectOutput ? 'happy' : 'sad';
    }
    return isFetchExplanationLoader ? 'thinking' : 'normal';
  };

  const getMascotBubbleMessage = () => {
    if (isFetchExplanationLoader) return "Processando analise lógica...";
    if (isAnswered) {
      if (isCorrectOutput) {
        const celebracoes = [
          "Sintaxe compilada com perfeição!",
          "Sssssensacional!",
          "Impecável, como uma joia rara!",
          "Compilado com 100% de sucesso!",
          "Solução brilhante!"
        ];
        return celebracoes[currentStep % celebracoes.length];
      } else {
        const incentivos = [
          "Circuito com ruído! Mas não se avexe.",
          "Opa, erramos a rota! Vamos analisar.",
          "Um pequeno arranhão na gema, faz parte!",
          "Quase lá! Erros ensinam novos scripts.",
          "Lógica escorregadia! Que tal debugar com IA?"
        ];
        return incentivos[currentStep % incentivos.length];
      }
    }
    // Default helpful hint
    return currentChallenge.explanation ? "Você consegue! Analise o trecho de código com calma." : "Vamos compilar nosso melhor esforço!";
  };

  // Multiple choice click
  const handleMultipleChoiceSelect = (option: string) => {
    if (isAnswered) return;
    setSelectedAnswer(option);
  };

  // Drag-and-drop order selection click
  const handleToggleDragBlock = (block: string) => {
    if (isAnswered) return;
    if (composedOrder.includes(block)) {
      setComposedOrder(prev => prev.filter(b => b !== block));
    } else {
      setComposedOrder(prev => [...prev, block]);
    }
  };

  // Verify core answer logic
  const handleVerifyAnswer = () => {
    if (isAnswered) return;

    let correct = false;

    if (currentChallenge.type === 'multiple_choice' || currentChallenge.type === 'boolean') {
      correct = selectedAnswer === currentChallenge.correctAnswer;
    } else if (currentChallenge.type === 'fill_blank') {
      correct = selectedAnswer === currentChallenge.correctAnswer;
    } else if (currentChallenge.type === 'drag_order') {
      const answersList = currentChallenge.correctAnswer as string[];
      correct = composedOrder.length === answersList.length && 
                composedOrder.every((val, index) => val === answersList[index]);
      setSelectedAnswer(composedOrder);
    }

    setIsCorrectOutput(correct);
    setIsAnswered(true);

    if (correct) {
      playSuccessSound();
    } else {
      playErrorSound();
      setHearts(prev => Math.max(0, prev - 1));
    }
  };

  // Request AI explanation from backend express server
  const handleAskMascotExplain = async () => {
    if (isFetchExplanationLoader || aiExplanationText) return;
    setIsFetchExplanationLoader(true);

    try {
      const payload = {
        mascotId: activeMascot.id,
        question: currentChallenge.question,
        codeSnippet: currentChallenge.codeSnippet,
        options: currentChallenge.options,
        wrongAnswer: selectedAnswer || "(Nenhuma alternativa)",
        correctAnswer: currentChallenge.correctAnswer
      };

      const res = await fetch('/api/explain', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      if (!res.ok) {
        throw new Error('Servidor indisponível.');
      }

      const data = await res.json();
      setAiExplanationText(data.explanation);
    } catch (err) {
      console.error(err);
      setAiExplanationText("🔌 Oh não! Encontrei um ruído na transmissão do meu servidor de IA. Mas não se preocupe: a resposta certa exige lógica e atenção! Tente a próxima questão.");
    } finally {
      setIsFetchExplanationLoader(false);
    }
  };

  // Hearts refill logic in case they run out of lives
  const handleBuyLife = () => {
    setLocalRefillMessage(null);
    if (userCoins >= 10) {
      setHearts(5);
      if (onDeductCoins) {
        onDeductCoins(10);
      }
      setLocalRefillMessage({ text: "❤️ Refil completo! Seu estoque foi preenchido com 5 corações.", type: 'success' });
    } else {
      setLocalRefillMessage({ text: "💎 Gemas insuficientes! Conclua mais lições primeiro para juntar CodeCoins.", type: 'error' });
    }
  };

  const handleNextStep = () => {
    if (hearts <= 0) {
      onExitLesson();
      return;
    }

    if (currentStep + 1 >= challenges.length) {
      // Completed last challenge! Play special sound and switch to complete screen state
      setIsCompletedState(true);
      playCelebrationSound();
    } else {
      setCurrentStep(prev => prev + 1);
    }
  };

  // Calculate top progress percentage
  const progressPercentage = Math.round(((currentStep + 1) / challenges.length) * 100);

  return (
    <div className="bg-white rounded-2xl border-2 border-brand-border p-6 shadow-sm min-h-[550px] flex flex-col relative overflow-hidden" id="active-lesson-frame">
      {/* 1. Header Progress Segment */}
      <div className="flex items-center justify-between gap-5 pb-5 border-b-2 border-brand-border shrink-0">
        <button 
          onClick={onExitLesson}
          className="text-slate-400 hover:text-slate-600 p-1.5 rounded-xl border-2 border-transparent hover:border-brand-border hover:bg-slate-50 transition-all cursor-pointer"
          title="Sair da Lição"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Progress bar container */}
        <div className="flex-1 bg-brand-light-gray h-4 rounded-full overflow-hidden border-2 border-brand-border">
          <motion.div 
            initial={{ width: 0 }}
            animate={{ width: `${progressPercentage}%` }}
            transition={{ type: "spring", stiffness: 100 }}
            className="bg-[#58CC02] h-full rounded-full"
          />
        </div>

        {/* Hearts and info section */}
        <div className="flex items-center gap-1.5 bg-brand-red/10 border-2 border-brand-red/35 px-3 py-1.5 rounded-xl select-none shrink-0">
          <Heart className="w-4 h-4 text-brand-red fill-brand-red animate-pulse" />
          <span className="text-xs font-black text-brand-red">{hearts} / 5</span>
        </div>
      </div>

      {/* Out of lives / hearts panel block or Completed section */}
      {isCompletedState ? (
        <div className="flex-1 flex flex-col items-center justify-center text-center py-8 px-4" id="lesson-completed-block">
          <MascotVisual id={activeMascot.id} expression="happy" speechBubble="Compilação Completa! Você mandou super bem!" size={120} />
          <h3 className="text-2xl font-black text-brand-green mt-6 uppercase tracking-wide">Lição Concluída!</h3>
          <p className="text-sm text-slate-500 max-w-sm mt-2 leading-relaxed font-bold">
            Você compilou cada desafio com habilidade e assimilou as regras lógicas perfeitamente!
          </p>

          <div className="grid grid-cols-2 gap-4 w-full max-w-md mt-6">
            <div className="bg-[#E4F8D5] border-2 border-[#58CC02] rounded-2xl p-4 flex flex-col items-center justify-center">
              <span className="text-[10px] font-black uppercase text-[#46A302] tracking-wider mb-1">XP Ganho</span>
              <span className="text-2xl font-black text-[#46A302]">+{lesson.xpReward} XP</span>
            </div>
            <div className="bg-[#FFF4E0] border-2 border-brand-orange rounded-2xl p-4 flex flex-col items-center justify-center">
              <span className="text-[10px] font-black uppercase text-brand-orange-dark tracking-wider mb-1 font-semibold">Moedas</span>
              <span className="text-2xl font-black text-brand-orange-dark">+{lesson.coinReward} Gemas</span>
            </div>
          </div>

          <div className="mt-8 flex flex-col gap-2 w-full max-w-sm">
            <button
              onClick={() => onFinishLesson(lesson.xpReward, lesson.coinReward, hearts)}
              className="w-full bg-brand-green border-b-4 border-brand-green-dark hover:bg-[#62e002] text-white font-extrabold py-4 px-6 rounded-xl text-xs transition-all active:translate-y-0.5 cursor-pointer uppercase tracking-wider text-center"
            >
              Concluir e Voltar ao Mapa
            </button>
          </div>
        </div>
      ) : hearts <= 0 ? (
        <div className="flex-1 flex flex-col items-center justify-center text-center py-8 px-4" id="out-of-hearts-block">
          <MascotVisual id={activeMascot.id} expression="sad" speechBubble="Nossos corações esgotaram!" size={110} />
          <h3 className="text-lg font-black text-slate-800 mt-4 uppercase">Vidas Esgotadas!</h3>
          
          {localRefillMessage && (
            <div className={`mt-3 p-3 rounded-xl border-2 text-xs font-bold leading-relaxed max-w-xs w-full ${
              localRefillMessage.type === 'success' 
                ? 'bg-[#E2F7D5] border-[#58CC02] text-[#46A302]' 
                : 'bg-[#FFE6E6] border-brand-red text-brand-red'
            }`}>
              {localRefillMessage.text}
            </div>
          )}

          <p className="text-xs text-slate-500 max-w-xs mt-3 leading-relaxed font-bold">
            Você perdeu todas as vidas cometendo erros de sintaxe. Que tal recarregar para continuar sem perder o progresso?
          </p>
          <div className="mt-6 flex flex-col gap-2 w-full max-w-xs">
            <button
              onClick={handleBuyLife}
              className="w-full bg-brand-orange border-b-4 border-brand-orange-dark hover:bg-orange-400 text-white font-extrabold py-3.5 px-4 rounded-xl text-xs flex items-center justify-center gap-2 transition-all active:translate-y-0.5 cursor-pointer shadow-sm uppercase tracking-wide"
            >
              <Coins className="w-4 h-4 text-white animate-bounce" />
              Recarregar (Custa 10 Gemas)
            </button>
            <button
              onClick={onExitLesson}
              className="w-full bg-brand-light-gray hover:bg-slate-100 border-2 border-brand-border text-slate-600 font-extrabold py-3 px-4 rounded-xl text-xs transition-all cursor-pointer uppercase tracking-wide"
            >
              Sair da Lição
            </button>
          </div>
        </div>
      ) : (
        /* Normal Game View */
        <>
          {/* Main Question + Mascot Layout */}
          <div className="flex-1 py-5 flex flex-col lg:flex-row gap-6 items-start">
            
            {/* Mascot on the left sidebar guiding */}
            <div className="w-full lg:w-[170px] flex justify-center shrink-0 lg:sticky lg:top-2 mt-2">
              <MascotVisual 
                id={activeMascot.id} 
                expression={getMascotExpression()} 
                speechBubble={getMascotBubbleMessage()} 
                size={110} 
              />
            </div>

            {/* Exercise challenge content */}
            <div className="flex-1 w-full space-y-4">
              <div>
                <span className="bg-brand-light-gray text-slate-500 text-[10px] font-black tracking-wider uppercase px-3 py-1.5 rounded-xl border-2 border-brand-border">
                  Exercício {currentStep + 1} de {challenges.length}
                </span>
                <h4 className="text-base font-black text-slate-800 mt-2 leading-relaxed">
                  {currentChallenge.question}
                </h4>
              </div>

              {/* Editable Code Snippet Container block */}
              {currentChallenge.codeSnippet && (
                <div className="bg-slate-900 rounded-xl p-4 font-mono text-xs text-slate-100 overflow-x-auto shadow-inner border-2 border-slate-800">
                  <pre className="whitespace-pre-wrap leading-relaxed">
                    {/* Render fill_blank blanks neatly inside code visual */}
                    {currentChallenge.type === 'fill_blank' ? (
                      <code>
                        {currentChallenge.codeSnippet.replace("___", selectedAnswer ? `[ ${selectedAnswer} ]` : "_____")}
                      </code>
                    ) : (
                      <code>{currentChallenge.codeSnippet}</code>
                    )}
                  </pre>
                </div>
              )}

              {/* ---------------- 2.1 MULTIPLE CHOICE WORKPLACE ---------------- */}
              {currentChallenge.type === 'multiple_choice' && (
                <div className="grid grid-cols-1 gap-2.5 mt-3" id="mc-options-box">
                  {currentChallenge.options.map((option, idx) => {
                    const isSelected = selectedAnswer === option;
                    return (
                      <button
                        key={idx}
                        disabled={isAnswered}
                        onClick={() => handleMultipleChoiceSelect(option)}
                        id={`option-${idx}`}
                        className={`text-left p-4 rounded-xl border-2 font-black text-xs transition-all flex items-center justify-between cursor-pointer ${
                          isSelected
                            ? 'border-brand-blue bg-brand-blue-light text-brand-blue-dark shadow-[0_4px_0_0_#1899D6]'
                            : 'border-brand-border hover:border-slate-350 hover:bg-slate-50 text-slate-700 bg-white shadow-[0_2px_0_0_#E5E5E5]'
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <span className={`w-6 h-6 flex items-center justify-center rounded-lg text-[10px] font-black border-2 ${
                            isSelected ? 'bg-brand-blue text-white border-brand-blue-dark' : 'bg-white text-slate-400 border-brand-border'
                          }`}>
                            {String.fromCharCode(65 + idx)}
                          </span>
                          <span>{option}</span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              )}

              {/* ---------------- 2.2 TRUE OR FALSE WORKPLACE ---------------- */}
              {currentChallenge.type === 'boolean' && (
                <div className="grid grid-cols-2 gap-3 mt-4" id="bool-options-box">
                  {currentChallenge.options.map((option, idx) => {
                    const isSelected = selectedAnswer === option;
                    return (
                      <button
                        key={idx}
                        disabled={isAnswered}
                        onClick={() => handleMultipleChoiceSelect(option)}
                        className={`p-6 rounded-xl border-2 font-black text-xs uppercase tracking-wide transition-all text-center flex flex-col items-center justify-center gap-2 cursor-pointer ${
                          isSelected
                            ? option === 'Verdadeiro'
                              ? 'border-brand-green bg-brand-green/10 text-[#46A302] shadow-[0_4px_0_0_#46A302]'
                              : 'border-brand-red bg-brand-red/10 text-brand-red shadow-[0_4px_0_0_#CC3B3B]'
                            : 'border-brand-border hover:border-slate-350 hover:bg-slate-50 text-slate-700 bg-white shadow-[0_2px_0_0_#E5E5E5]'
                        }`}
                      >
                        <span className="text-xl mb-1">{option === 'Verdadeiro' ? '✅' : '❌'}</span>
                        <span>{option}</span>
                      </button>
                    );
                  })}
                </div>
              )}

              {/* ---------------- 2.3 FILL IN THE BLANK WORKPLACE ---------------- */}
              {currentChallenge.type === 'fill_blank' && (
                <div className="mt-3 flex flex-col gap-3">
                  <span className="text-[10px] uppercase font-black text-slate-400 tracking-wider">Escolha a opção para preencher a lacuna:</span>
                  <div className="flex flex-wrap gap-2.5" id="fill-blanks-options-box">
                    {currentChallenge.options.map((option, idx) => {
                      const isSelected = selectedAnswer === option;
                      return (
                        <button
                          key={idx}
                          disabled={isAnswered}
                          onClick={() => handleMultipleChoiceSelect(option)}
                          className={`px-4 py-2.5 rounded-xl border-2 font-black text-xs transition-all cursor-pointer ${
                            isSelected
                              ? 'bg-brand-blue border-brand-blue-dark text-white shadow-[0_3px_0_0_#1899D6]'
                              : 'bg-white hover:bg-slate-50 border-brand-border text-slate-700 shadow-[0_2px_0_0_#E5E5E5]'
                          }`}
                        >
                          {option}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* ---------------- 2.4 DRAG AND ORDER WORKPLACE ---------------- */}
              {currentChallenge.type === 'drag_order' && (
                <div className="mt-3 space-y-4" id="drag-order-box">
                  {/* Workspace ordered lines */}
                  <div>
                    <span className="text-[10px] uppercase font-black text-slate-400 block mb-1.5 tracking-wider">Blocos montados (Clique para remover):</span>
                    <div className="border-2 border-dashed border-brand-border rounded-xl p-4 min-h-[70px] bg-[#F7F7F7] flex flex-wrap gap-2 items-center">
                      {composedOrder.length === 0 ? (
                        <span className="text-[11px] text-slate-400 font-bold italic">Construa a lógica clicando nos blocos abaixo...</span>
                      ) : (
                        composedOrder.map((block, idx) => (
                          <button
                            key={idx}
                            disabled={isAnswered}
                            onClick={() => handleToggleDragBlock(block)}
                            className="bg-brand-blue-light border-2 border-[#84D8FF] p-2 text-brand-blue-dark font-mono text-xs rounded-lg shadow-[0_2px_0_0_#1899D6] hover:bg-[#84D8FF]/30 transition-all font-black cursor-pointer"
                          >
                            {block}
                          </button>
                        ))
                      )}
                    </div>
                  </div>

                  {/* Available blocks reservoir */}
                  <div>
                    <span className="text-[10px] uppercase font-black text-slate-400 block mb-1.5 tracking-wider">Blocos disponíveis:</span>
                    <div className="flex flex-wrap gap-2">
                      {currentChallenge.options.map((block, idx) => {
                        const isChosen = composedOrder.includes(block);
                        return (
                          <button
                            key={idx}
                            disabled={isAnswered || isChosen}
                            onClick={() => handleToggleDragBlock(block)}
                            className={`p-2.5 text-xs font-mono rounded-lg border-2 transition-all font-black ${
                              isChosen
                                ? 'bg-slate-100 border-brand-border text-slate-300 cursor-not-allowed opacity-50'
                                : 'bg-white border-brand-border hover:border-slate-400 text-slate-700 cursor-pointer shadow-[0_2px_0_0_#CECECE]'
                            }`}
                          >
                            {block}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* 3. Sliding Footer verification response slide drawer */}
          <div className={`mt-auto -mx-6 -mb-6 p-6 border-t-2 rounded-b-2xl transition-all ${
            isAnswered
              ? isCorrectOutput
                ? 'bg-[#E2F7D5] border-[#58CC02]/30 text-[#46A302]'
                : 'bg-[#FFE6E6] border-brand-red/30 text-brand-red'
              : 'bg-white border-brand-border'
          }`} id="action-footer-bar">
            
            {/* Expanded AI explanation body block */}
            {isAnswered && (
              <div className="mb-4">
                <div className="flex items-center gap-2">
                  <CheckCircle className={`w-6 h-6 stroke-[3] ${isCorrectOutput ? 'text-brand-green' : 'text-brand-red'}`} />
                  <span className={`text-sm font-black uppercase tracking-wider ${isCorrectOutput ? 'text-[#46A302]' : 'text-brand-red'}`}>
                    {isCorrectOutput ? 'Incrível! Resposta correta.' : 'Ops, sintaxe com bug!'}
                  </span>
                </div>

                {/* Local default offline clue text */}
                {!isCorrectOutput && !aiExplanationText && (
                  <p className="text-xs text-slate-600 font-bold mt-1.5 max-w-xl leading-relaxed">
                    Sua escolha ideal seria: <strong className="font-extrabold text-[#4B4B4B]">{Array.isArray(currentChallenge.correctAnswer) ? (currentChallenge.correctAnswer as string[]).join(" -> ") : currentChallenge.correctAnswer}</strong>.
                  </p>
                )}

                {/* Explain of AI button block */}
                {!isCorrectOutput && !aiExplanationText && (
                  <button
                    onClick={handleAskMascotExplain}
                    disabled={isFetchExplanationLoader}
                    className="mt-3 bg-brand-blue border-b-4 border-brand-blue-dark hover:bg-[#34bbf3] text-white font-extrabold px-4 py-3 rounded-xl text-xs flex items-center justify-center gap-2 transition-all active:translate-y-0.5 cursor-pointer uppercase tracking-wider"
                  >
                    {isFetchExplanationLoader ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        Montando circuito explicativo IA...
                      </>
                    ) : (
                      <>
                        <Lightbulb className="w-4 h-4 text-amber-200 fill-amber-200" />
                        Perguntar ao Mascote (Explicar por IA)
                      </>
                    )}
                  </button>
                )}

                {/* AI generated explanation box */}
                <AnimatePresence>
                  {aiExplanationText && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="mt-3 bg-white border-2 border-brand-border p-4 rounded-xl shadow-sm space-y-2 text-slate-700 max-w-2xl text-xs leading-relaxed"
                    >
                      <div className="flex items-center gap-1.5 font-bold text-brand-blue uppercase tracking-wider text-[10px]">
                        <Bot className="w-4 h-4 shrink-0" />
                        Explicação de {activeMascot.name}
                      </div>
                      <p className="whitespace-pre-wrap font-bold text-slate-600 leading-relaxed">{aiExplanationText}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            )}

            {/* Buttons toggling bar */}
            <div className="flex justify-end items-center gap-4">
              {!isAnswered ? (
                <button
                  onClick={handleVerifyAnswer}
                  disabled={
                    currentChallenge.type === 'drag_order'
                      ? composedOrder.length === 0
                      : selectedAnswer === null
                  }
                  className="w-full md:w-auto bg-brand-green border-b-4 border-brand-green-dark disabled:bg-brand-light-gray disabled:border-brand-border disabled:text-brand-inactive-text hover:bg-[#62e002] text-white font-black py-4 px-8 rounded-xl text-xs transition-all tracking-wider cursor-pointer text-center uppercase"
                >
                  VERIFICAR RESPOSTA
                </button>
              ) : (
                <button
                  onClick={handleNextStep}
                  className={`w-full md:w-auto text-white font-black py-4 px-8 rounded-xl text-xs transition-all tracking-wider cursor-pointer text-center uppercase border-b-4 ${
                    isCorrectOutput
                      ? 'bg-brand-green border-brand-green-dark hover:bg-[#62e002]'
                      : 'bg-brand-red border-[#CC3B3B] hover:bg-[#ff5c5c]'
                  }`}
                >
                  {currentStep + 1 >= challenges.length ? 'VER RESULTADOS' : 'CONTINUAR'}
                </button>
              )}
            </div>
          </div>
        </>
      )}
    </div>
  );
}

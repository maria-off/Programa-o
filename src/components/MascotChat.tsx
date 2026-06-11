/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef, useEffect } from 'react';
import { Send, Trash2, HelpCircle, Bot, Sparkles, MessageSquareHeart } from 'lucide-react';
import { Mascot, MascotId, ChatMessage } from '../types';
import MascotVisual from './MascotVisual';

interface MascotChatProps {
  activeMascot: Mascot;
}

export default function MascotChat({ activeMascot }: MascotChatProps) {
  const [messages, setMessages] = useState<ChatMessage[]>(() => {
    // Attempt local restoring of chat history
    const saved = localStorage.getItem(`bitlingo_chat_${activeMascot.id}`);
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        return parsed.map((m: any) => ({ ...m, timestamp: new Date(m.timestamp) }));
      } catch (e) {
        // ignore
      }
    }
    // Default initial greeting message
    return [
      {
        id: 'initial_greet',
        sender: 'mascot',
        text: activeMascot.greeting,
        timestamp: new Date()
      }
    ];
  });

  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  // Save chat on edit
  useEffect(() => {
    localStorage.setItem(`bitlingo_chat_${activeMascot.id}`, JSON.stringify(messages));
  }, [messages, activeMascot.id]);

  // Handle auto scroll
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputValue.trim() || isTyping) return;

    const userText = inputValue;
    setInputValue('');

    const userMsg: ChatMessage = {
      id: `m_${Date.now()}_u`,
      sender: 'user',
      text: userText,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMsg]);
    setIsTyping(true);

    try {
      // Pack current history to send as context (sending last 8 messages for cost efficiency)
      const messageHistory = [...messages, userMsg].map(m => ({
        sender: m.sender,
        text: m.text
      }));

      const res = await fetch('/api/chat-mascot', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          mascotId: activeMascot.id,
          messages: messageHistory
        })
      });

      if (!res.ok) {
        throw new Error('Servidor indisponível');
      }

      const data = await res.json();
      
      const mascotMsg: ChatMessage = {
        id: `m_${Date.now()}_m`,
        sender: 'mascot',
        text: data.reply || 'Erro ao processar código. Me pergunte novamente, programador!',
        timestamp: new Date()
      };

      setMessages(prev => [...prev, mascotMsg]);
    } catch (err) {
      console.error(err);
      const errorMsg: ChatMessage = {
        id: `m_${Date.now()}_m`,
        sender: 'mascot',
        text: `🔌 Opa! Parece que meus circuitos estão desconectados temporariamente ou o servidor instabilizou. Pergunte de novo!`,
        timestamp: new Date()
      };
      setMessages(prev => [...prev, errorMsg]);
    } finally {
      setIsTyping(false);
    }
  };

  const handleClearChat = () => {
    if (window.confirm("Deseja apagar o histórico de conversa com este mascote?")) {
      const reset = [
        {
          id: `greet_${Date.now()}`,
          sender: 'mascot',
          text: activeMascot.greeting,
          timestamp: new Date()
        }
      ] as ChatMessage[];
      setMessages(reset);
      localStorage.removeItem(`bitlingo_chat_${activeMascot.id}`);
    }
  };

  const loadSamplePrompt = (promptText: string) => {
    setInputValue(promptText);
  };

  return (
    <div className="bg-white rounded-2xl border-2 border-brand-border p-5 shadow-sm flex flex-col h-[580px]" id="mascot-chat-container">
      {/* Header Panel */}
      <div className="flex items-center justify-between pb-4 border-b-2 border-brand-border shrink-0">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl overflow-hidden shrink-0 bg-brand-blue-light border-2 border-[#84D8FF] flex items-center justify-center p-1">
            <MascotVisual id={activeMascot.id} size={44} expression={isTyping ? 'thinking' : 'normal'} animated={false} />
          </div>
          <div>
            <h3 className="text-sm font-black text-slate-800 flex items-center gap-1.5 uppercase">
              Conversar com {activeMascot.name}
              <Sparkles className="w-4 h-4 text-brand-blue" />
            </h3>
            <p className="text-[10px] font-bold text-emerald-500 flex items-center gap-1 uppercase tracking-wider">
              <span className="w-2 h-2 bg-brand-green rounded-full animate-pulse" />
              Tire dúvidas de lógica via IA
            </p>
          </div>
        </div>

        <button
          onClick={handleClearChat}
          className="p-2 text-slate-400 hover:text-brand-red hover:bg-[#FFF5F5] border-2 border-transparent hover:border-brand-red/25 rounded-xl transition-all cursor-pointer"
          title="Limpar Conversa"
        >
          <Trash2 className="w-4 h-4" />
        </button>
      </div>

      {/* Suggestion Prompts if conversation is short */}
      {messages.length < 3 && (
        <div className="py-3 px-3 flex flex-wrap gap-2 bg-brand-light-gray rounded-xl border-2 border-brand-border md:mt-2.5 mb-2 shrink-0">
          <span className="text-[10px] text-slate-400 font-extrabold w-full uppercase tracking-wider">💡 DICAS DE PERGUNTAS SUGERIDAS:</span>
          <button
            onClick={() => loadSamplePrompt("O que é uma variável e para que serve?")}
            className="text-[11px] font-extrabold text-[#777777] bg-white border-2 border-brand-border px-3 py-1.5 rounded-xl hover:border-brand-blue hover:text-brand-blue transition-all text-left cursor-pointer"
          >
            "O que é uma variável?" 📦
          </button>
          <button
            onClick={() => loadSamplePrompt("Pode me dar um exemplo prático de loop 'While'?")}
            className="text-[11px] font-extrabold text-[#777777] bg-white border-2 border-brand-border px-3 py-1.5 rounded-xl hover:border-brand-blue hover:text-brand-blue transition-all text-left cursor-pointer"
          >
            "O que é o loop 'While'?" 🔄
          </button>
          <button
            onClick={() => loadSamplePrompt("Qual a diferença real entre const, let e var no JS?")}
            className="text-[11px] font-extrabold text-[#777777] bg-white border-2 border-brand-border px-3 py-1.5 rounded-xl hover:border-brand-blue hover:text-brand-blue transition-all text-left cursor-pointer"
          >
            "Diferença de const, let e var" 🛠️
          </button>
        </div>
      )}

      {/* Message Stream */}
      <div className="flex-1 overflow-y-auto py-4 space-y-4 pr-1 scrollbar-thin scrollbar-thumb-slate-200" id="chat-messages-box">
        {messages.map((m) => {
          const isMascot = m.sender === 'mascot';
          return (
            <div
              key={m.id}
              className={`flex items-start gap-2.5 ${isMascot ? 'justify-start' : 'justify-end'}`}
            >
              {isMascot && (
                <div className="w-8 h-8 rounded-lg bg-brand-blue-light border-2 border-[#84D8FF] overflow-hidden shrink-0 flex items-center justify-center p-0.5">
                  <MascotVisual id={activeMascot.id} size={28} animated={false} />
                </div>
              )}

              <div
                className={`max-w-[78%] px-4 py-3 rounded-2xl text-xs leading-relaxed whitespace-pre-wrap ${
                  isMascot
                    ? 'bg-brand-light-gray border-2 border-brand-border text-slate-800 rounded-tl-none font-bold'
                    : 'bg-brand-blue text-white rounded-tr-none font-bold shadow-sm'
                }`}
              >
                {m.text}
                <span className="block text-[8px] text-right mt-1.5 opacity-60 font-medium">
                  {m.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </span>
              </div>
            </div>
          );
        })}

        {isTyping && (
          <div className="flex items-start gap-2.5 justify-start">
            <div className="w-8 h-8 rounded-lg bg-brand-blue-light border-2 border-[#84D8FF] overflow-hidden shrink-0 flex items-center justify-center p-0.5">
              <MascotVisual id={activeMascot.id} size={28} expression="thinking" animated={true} />
            </div>
            <div className="bg-brand-light-gray border-2 border-brand-border text-slate-800 px-4 py-3 rounded-2xl rounded-tl-none text-xs font-bold flex items-center gap-1">
              <span>{activeMascot.name} está pensando</span>
              <span className="flex gap-0.5 ml-1">
                <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce delay-100" />
                <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce delay-200" />
                <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce delay-300" />
              </span>
            </div>
          </div>
        )}
        <div ref={chatEndRef} />
      </div>

      {/* Input form */}
      <form onSubmit={handleSendMessage} className="mt-auto pt-3 border-t-2 border-brand-border flex gap-2 shrink-0">
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder={`Pergunte algo de código para ${activeMascot.name}...`}
          className="flex-1 bg-brand-light-gray border-2 border-brand-border hover:border-slate-300 focus:border-brand-blue focus:bg-white rounded-xl px-4 py-3 text-xs font-bold text-slate-800 placeholder-slate-400 outline-none transition-all"
          maxLength={400}
        />
        <button
          type="submit"
          disabled={!inputValue.trim() || isTyping}
          className="bg-brand-blue border-b-4 border-brand-blue-dark hover:bg-[#34bbf3] disabled:bg-brand-border disabled:border-brand-border text-white px-5 rounded-xl shadow-sm transition-all font-bold cursor-pointer active:translate-y-0.5"
        >
          <Send className="w-4 h-4 text-white" />
        </button>
      </form>
    </div>
  );
}

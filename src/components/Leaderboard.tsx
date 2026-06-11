/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useMemo } from 'react';
import { Trophy, HelpCircle, Flame, Medal, Award } from 'lucide-react';

interface LeaderboardProps {
  userXp: number;
}

interface Competitor {
  name: string;
  xp: number;
  avatar: string;
  isCurrentUser?: boolean;
  streak: number;
}

export default function Leaderboard({ userXp }: LeaderboardProps) {
  // Pre-seed funny programmer opponents
  const baseCompetitors: Competitor[] = [
    { name: 'Ada_Lovelace_Bot', xp: 550, avatar: '🤖', streak: 12 },
    { name: 'Codificador_Sem_Cafe', xp: 340, avatar: '☕', streak: 4 },
    { name: 'Bug_Slayer_99', xp: 210, avatar: '🐛', streak: 8 },
    { name: 'PyQueen_Snake', xp: 140, avatar: '🐍', streak: 3 },
    { name: 'NoobCoder_42', xp: 45, avatar: '👶', streak: 1 },
  ];

  // Merge the user and sort to calculate dynamic real-time standing
  const standings = useMemo(() => {
    const list = [...baseCompetitors, { name: 'Você (Programador)', xp: userXp, avatar: '💻', isCurrentUser: true, streak: 5 }];
    return list.sort((a, b) => b.xp - a.xp);
  }, [userXp]);

  return (
    <div className="bg-white rounded-2xl border-2 border-brand-border p-5 shadow-sm overflow-hidden" id="leaderboard-card">
      <div className="flex items-center justify-between mb-5">
        <div className="flex items-center gap-2.5">
          <div className="bg-brand-blue-light p-2.5 rounded-xl border-2 border-[#84D8FF]">
            <Trophy className="w-5 h-5 text-brand-blue-dark" />
          </div>
          <div>
            <h3 className="text-xs font-black text-slate-800 uppercase tracking-tight">Liga dos Compiladores</h3>
            <p className="text-[9px] font-black text-[#AFAFAF] tracking-wider">CLASSIFICAÇÃO SEMANAL DE XP</p>
          </div>
        </div>
        <span className="bg-brand-blue-light text-brand-blue-dark text-[10px] font-black px-2.5 py-1 rounded-xl border-2 border-[#84D8FF] uppercase">
          Divisão Esmeralda
        </span>
      </div>

      {/* Ladder standings */}
      <div className="space-y-2.5">
        {standings.map((competitor, index) => {
          const rank = index + 1;
          const isUser = competitor.isCurrentUser;

          return (
            <div
              key={competitor.name}
              id={`rank-row-${rank}`}
              className={`flex items-center justify-between p-3.5 rounded-xl transition-all border-2 ${
                isUser
                  ? 'bg-brand-blue-light/50 border-[#84D8FF] shadow-sm'
                  : 'bg-[#F7F7F7] hover:bg-slate-100 border-brand-border'
              }`}
            >
              <div className="flex items-center gap-3">
                {/* Rank Badge */}
                <span className="w-7 h-7 flex items-center justify-center font-bold text-sm">
                  {rank === 1 ? (
                    <span className="text-lg">🥇</span>
                  ) : rank === 2 ? (
                    <span className="text-lg">🥈</span>
                  ) : rank === 3 ? (
                    <span className="text-lg">🥉</span>
                  ) : (
                    <span className="text-xs font-black text-slate-400">#{rank}</span>
                  )}
                </span>

                {/* Avatar icon */}
                <span className="text-xl w-8 h-8 flex items-center justify-center bg-white rounded-xl shadow-sm border-2 border-brand-border">
                  {competitor.avatar}
                </span>

                {/* Name */}
                <div>
                  <span className={`text-xs font-black block ${isUser ? 'text-brand-blue-dark' : 'text-slate-700'}`}>
                    {competitor.name}
                  </span>
                  {competitor.streak > 0 && (
                    <span className="text-[9px] text-brand-orange font-black flex items-center gap-0.5 mt-0.5">
                      🔥 {competitor.streak} DIAS DE OFENSIVA
                    </span>
                  )}
                </div>
              </div>

              {/* Total score */}
              <div className="text-right">
                <span className={`text-xs font-black block ${isUser ? 'text-[#1899D6]' : 'text-slate-600'}`}>
                  {competitor.xp} <span className="text-[10px] font-bold text-[#AFAFAF]">XP</span>
                </span>
                {isUser && (
                  <span className="text-[8px] font-black uppercase text-brand-blue block tracking-wide">
                    SEU PROGRESSO
                  </span>
                )}
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-4 bg-brand-light-gray rounded-xl p-3 flex gap-2.5 items-start border-2 border-brand-border">
        <HelpCircle className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
        <p className="text-[10.5px] text-slate-500 leading-relaxed font-bold">
          DICA: Complete lições nos níveis <strong>MÉDIO</strong> e <strong>DIFÍCIL</strong> para disparar no topo da liga e obter mais CodeCoins!
        </p>
      </div>
    </div>
  );
}

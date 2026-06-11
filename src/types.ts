/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

// Mascot types
export type MascotId = 'bit' | 'py' | 'ruby';

export interface Mascot {
  id: MascotId;
  name: string;
  species: string;
  personality: string;
  accent: string; // Describe how they speak (e.g., highly technical, enthusiastic reptile, elegant/focused gem)
  description: string;
  color: string; // Tailwind class color
  bgGradient: string; // Tailwind bg gradient
  greeting: string;
  systemInstruction: string; // Prompt for Gemini API
}

// User state models
export interface UserState {
  xp: number;
  coins: number;
  lives: number;
  selectedMascot: MascotId | null;
  currentDifficulty: 'facil' | 'medio' | 'dificil';
  completedLessons: string[]; // List of completed lesson IDs
  activeLessonId: string | null;
  streak: number;
  lastActive: string | null; // Date string
  hasCompletedTutorial: boolean;
}

// Challenge Types (Duolingo Style)
export type ChallengeType = 
  | 'multiple_choice'  // Escolha a alternativa correta
  | 'drag_order'        // Ordene os blocos de código para realizar uma tarefa
  | 'fill_blank'        // Preencha a fresta/lacuna com o operando correto
  | 'boolean';          // Verdadeiro ou Falso

export interface Challenge {
  id: string;
  type: ChallengeType;
  difficulty: 'facil' | 'medio' | 'dificil';
  title: string;       // E.g., "Variáveis e Tipos"
  question: string;    // O enunciado da pergunta
  codeSnippet?: string; // Código de exemplo (opcional)
  options: string[];   // Alternativas, ou blocos para ordenar, ou opções para arrastar
  correctAnswer: string | string[]; // Resposta idêntica à string (ou array para ordem correta)
  explanation: string; // Explicação local offline padrão
}

// Lesson model
export interface Lesson {
  id: string;
  title: string;
  description: string;
  difficulty: 'facil' | 'medio' | 'dificil';
  challengesCount: number;
  icon: string; // Lucide icon name
  xpReward: number;
  coinReward: number;
}

// Chat message for Mascot Chat
export interface ChatMessage {
  id: string;
  sender: 'user' | 'mascot';
  text: string;
  timestamp: Date;
}

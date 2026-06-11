/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Lazy-initialized Gemini client
let aiClient: GoogleGenAI | null = null;

function getGeminiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === "MY_GEMINI_API_KEY" || apiKey.trim() === "") {
    console.warn("[BitLingo Server] GEMINI_API_KEY environment variable is not set. Using fallback simulations.");
    return null;
  }
  if (!aiClient) {
    aiClient = new GoogleGenAI({
      apiKey: apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        }
      }
    });
  }
  return aiClient;
}

// ----------------- API ENDPOINTS -----------------

// Endpoint 1: Explain the user's mistake
app.post("/api/explain", async (req, res) => {
  try {
    const { mascotId, question, codeSnippet, options, wrongAnswer, correctAnswer } = req.body;

    const systemInstructions: Record<string, string> = {
      bit: `Você é "Bit, o Robô", um simpático assistente robôtico do BitLingo. Seu tom é analítico, computacional, amigável e técnico. Use termos como "Compilando explicação...", "Erro de sintaxe!", etc. Use emojis como 🤖, ⚡, 💻.`,
      py: `Você é "Py, a Cobra", uma cobrinha verde mentora. Seu tom é super descontraído, engraçado e prega legibilidade ("Código limpo!"). Evite termos formais. Use emojis como 🐍, 🟢, 💡.`,
      ruby: `Você é "Ruby, a Gema", uma gema cristalina elegante. Seu tom é sofisticado, educado e foca na beleza d'arte de programar ("Código é arte"). Use emojis como 💎, ✨, 🔴.`
    };

    const chosenInstruction = systemInstructions[mascotId] || systemInstructions.bit;

    const prompt = `Como seu mentor de programação, me explique em português, de forma sucinta e didática, por que eu errei esta questão.
Mantenha a resposta com menos de 3 parágrafos e fale diretamente comigo de acordo com sua personalidade.

A questão era: "${question}"
${codeSnippet ? `Código fornecido:\n\`\`\`\n${codeSnippet}\n\`\`\`` : ""}
Alternativas: ${JSON.stringify(options)}
A resposta correta é: "${Array.isArray(correctAnswer) ? correctAnswer.join(" -> ") : correctAnswer}"
Eu respondi incorretamente: "${Array.isArray(wrongAnswer) ? wrongAnswer.join(" -> ") : wrongAnswer}"

Explique de maneira encorajadora o erro e dê uma dica de ouro para resolver isso no futuro, sem ser redundante.`;

    const ai = getGeminiClient();

    if (!ai) {
      // Simulate offline mascot response
      const fallbacks: Record<string, string> = {
        bit: `🤖 [Modo Simulado] Alerta de circuito! Você escolheu "${wrongAnswer}", mas a resposta otimizada é "${correctAnswer}". Lembre-se: em lógica de computador, cada caractere importa! Revise os detalhes de atribuição ou índice. Continue computando! ⚡`,
        py: `🐍 [Modo Simulado] Sssssinto que escorregamos nessa! Você marcou "${wrongAnswer}" e o caminho ideal é "${correctAnswer}". Na programação, o código limpo e simples sempre vence. Respire fundo e tente novamente! 🟢`,
        ruby: `💎 [Modo Simulado] Um pequeno arranhão na nossa lapidação. Sua escolha de "${wrongAnswer}" não poliu o código tão elegantemente quanto "${correctAnswer}". Mas cada erro é uma faceta lapidada da sua inteligência. Vamos brilhar na próxima! ✨`
      };
      return res.json({ explanation: fallbacks[mascotId] || fallbacks.bit });
    }

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        systemInstruction: chosenInstruction,
        temperature: 0.7,
      },
    });

    res.json({ explanation: response.text || "Não foi possível gerar uma explicação no momento. Tente de novo!" });
  } catch (error: any) {
    console.error("Error in /api/explain:", error);
    res.status(500).json({ error: "Erro interno do servidor para processar a explicação.", details: error.message });
  }
});

// Endpoint 2: Mascot Interactive Chat Room
app.post("/api/chat-mascot", async (req, res) => {
  try {
    const { mascotId, messages } = req.body;

    const mascotInstructions: Record<string, string> = {
      bit: `Você é "Bit, o Robô" do BitLingo. Fale de forma amigável e um pouco robótica. Destaque conceitos de programação. Responda em português, usando emojis (🤖, ⚡, 💻). Ajude o usuário a aprender codificação de maneira divertida.`,
      py: `Você é "Py, a Cobra" do BitLingo. Seu tom é relaxado, descontraído, focado em simplicidade. Adora dar dicas de códigos limpos. Use sss no começo de algumas palavras para soar como cobra e emojis (🐍, 🟢, 💡).`,
      ruby: `Você é "Ruby, a Gema" do BitLingo. Fale de forma muito elegante, educada e polida. Ensine código comparando-o com arte ou lapidação de joias preciosa. Use emojis (💎, ✨, 🔴).`
    };

    const systemInstruction = mascotInstructions[mascotId] || mascotInstructions.bit;

    // Convert client-side message format to Gemini standard parts
    // Client message: { sender: 'user' | 'mascot', text: string }
    // Gemini content: { role: 'user' | 'model', parts: [{ text: string }] }
    const formattedContents = messages.map((m: any) => ({
      role: m.sender === 'user' ? 'user' : 'model',
      parts: [{ text: m.text }]
    }));

    // Limit length to avoid enormous token usage
    const recentContents = formattedContents.slice(-10);

    const ai = getGeminiClient();

    if (!ai) {
      // Simulate offline chat responses
      const lastUserMsg = messages[messages.length - 1]?.text || "";
      const simulatedReplies: Record<string, string> = {
        bit: `🤖 [Conexão Simulada] Entendi seu questionamento sobre "${lastUserMsg}"! Como estou no modo econômico local, posso te dizer que a depuração é a arte de remover bugs! Para continuar aprendendo em tempo real, configure sua chave GEMINI_API_KEY nas Configurações! 💻⚡`,
        py: `🐍 [Conexão Simulada] Sssssensacional sua pergunta sobre "${lastUserMsg}"! No modo offline eu rastejo mais devagar, mas lembre-se: escreva códigos legíveis e evite complicações! Adicione a chave secreta do Gemini para batermos um papo completo! 🟢`,
        ruby: `💎 [Conexão Simulada] Sua indagação sobre "${lastUserMsg}" é de extrema finura estética. Meus sensores de brilho indicam que lapidar o conhecimento leva tempo. Insira sua chave secreta da API do Gemini para darmos profundidade a este debate! ✨`
      };
      return res.json({ reply: simulatedReplies[mascotId] || simulatedReplies.bit });
    }

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: recentContents,
      config: {
        systemInstruction: systemInstruction,
        temperature: 0.7,
      },
    });

    res.json({ reply: response.text || "Estou reconfigurando meus circuitos... Pergunte novamente, por favor!" });
  } catch (error: any) {
    console.error("Error in /api/chat-mascot:", error);
    res.status(500).json({ error: "Erro interno do servidor para processar a conversa.", details: error.message });
  }
});


// ----------------- VITE MIXED ENVIRONMENT -----------------

async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    // Development Mode
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    // Production Mode
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`[BitLingo] Servidor fullstack rodando em http://localhost:${PORT}`);
  });
}

startServer();

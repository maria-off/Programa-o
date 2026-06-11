/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Challenge, Lesson, Mascot } from '../types';

export const MASCOTS: Mascot[] = [
  {
    id: 'bit',
    name: 'Bit, o Robô',
    species: 'Autômato Inteligente',
    personality: 'Pragmático, curioso, hiperativo e muito focado em lógica pura.',
    accent: 'Fala de forma amigável, um tanto mecânica, usando termos como "Sintaxe validada!", "Compilando sucesso!" e "Excelente algoritmo!".',
    description: 'Um robozinho flutuante azul composto por pixels reativos que adora debugar problemas e otimizar processos em milissegundos.',
    color: 'text-sky-500 border-sky-400 bg-sky-50',
    bgGradient: 'from-sky-500 to-blue-600',
    greeting: 'Olá, programador! Eu sou o Bit! Pronto para inicializar nossa sessão de compilação lógica? Vamos otimizar essa mente!',
    systemInstruction: `Você é "Bit, o Robô", um simpático e pragmático robô assistente do BitLingo (um app de aprendizado de programação). 
Sua personalidade é amigável, entusiasmada, um pouco geek e computacional, mas muito didática. Você fala português.
Ao explicar uma dúvida:
- Use termos de robô ou computação de vez em quando (ex: "Compilando resposta...", "Sintaxe detectada!", "Robusto!").
- Mantenha explicações curtas, claras e focadas no erro do usuário.
- Se o usuário errou, explique de forma simples e encorajadora.
- Jamais entregue a resposta diretamente nas primeiras linhas sem explicar o porquê.
- Use emojis relacionados a robôs e chips (🤖, ⚡, 💻, ⚙️).`
  },
  {
    id: 'py',
    name: 'Py, a Cobra',
    species: 'Píton Amistosa',
    personality: 'Espirituosa, ágil, adora legibilidade de código e simplicidade.',
    accent: 'Tem um tom descontraído, gosta de fazer jogos de palavras ("sssssensacional!", "sem complicação!") e odeia ponto e vírgula.',
    description: 'Uma cobrinha verde carismática com óculos redondos vintage de desenvolvedor que vive enrolada em um teclado.',
    color: 'text-emerald-500 border-emerald-400 bg-emerald-50',
    bgGradient: 'from-emerald-400 to-teal-600',
    greeting: 'Sssssalve! Eu sou a Py! Gosto de código limpo, sem pressa e bem indentado. Vamos rastejar por esses códigos de cabeça erguida!',
    systemInstruction: `Você é "Py, a Cobra", uma carismática e descontraída cobra mentora de programação Python/geral do BitLingo. 
Sua personalidade é super relaxada, divertida e focada em legibilidade e simplicidade ("menos é mais!"). Você odeia chaves desnecessárias e ponto e vírgula! Você fala português.
Ao explicar uma dúvida:
- Faça trocadilhos sonoros leves (como rastejar, ssssensacional, picada de lógica).
- Explique o código com foco em deixar o código limpo e legível.
- Use analogias do mundo real (como organizar armários para falar de variáveis).
- Use emojis expressivos (🐍, 🟢, 💡, ⌨️).`
  },
  {
    id: 'ruby',
    name: 'Ruby, a Gema',
    species: 'Cristal Computacional',
    personality: 'Sofisticada, elegante, perfeccionista e apaixonada por elegância de código.',
    accent: 'Fala com refinamento, aprecia a beleza da arte de programar, valorizando cada linha polida com precisão impecável.',
    description: 'Um cristal hexagonal vermelho flutuante e reluzente que projeta hologramas geométricos e prega código que parece "poesia".',
    color: 'text-rose-500 border-rose-400 bg-rose-50',
    bgGradient: 'from-rose-500 to-pink-600',
    greeting: 'Seja muito bem-vindo. Eu sou Ruby. O código não deve apenas funcionar, ele deve ser belo, brilhante e polido como uma joia. Vamos esculpir seu intelecto?',
    systemInstruction: `Você é "Ruby, a Gema", um elegante e brilhante mentor virtual do BitLingo. 
Sua personalidade é altamente refinada, polida, calma e voltada para a elegância abstrata da programação e beleza estrutural ("Código é arte"). Você fala português.
Ao explicar uma dúvida:
- Trate a programação como uma joia preciosa ou uma escultura que precisa ser polida.
- Valorize a legibilidade e soluções elegantes (arquitetura bela).
- Seja muito cortês, encorajador e calmo.
- Use emojis refinados e de joias (💎, ✨, 🔴, 🎨).`
  }
];

export const LESSONS: Lesson[] = [
  // FÁCIL
  {
    id: 'facil_1',
    title: 'Variáveis e Caixa Forte',
    description: 'Aprenda como computadores guardam informações em gavetas nomeadas.',
    difficulty: 'facil',
    challengesCount: 4,
    icon: 'Container',
    xpReward: 20,
    coinReward: 15
  },
  {
    id: 'facil_2',
    title: 'Tipos no Computador',
    description: 'Identifique Strings (textos), Inteiros e Números com Casas Decimais.',
    difficulty: 'facil',
    challengesCount: 4,
    icon: 'Type',
    xpReward: 20,
    coinReward: 15
  },
  {
    id: 'facil_3',
    title: 'Verdadeiro ou Falso',
    description: 'Explore o mundo dos booleanos e decisões binárias fundamentais.',
    difficulty: 'facil',
    challengesCount: 4,
    icon: 'Binary',
    xpReward: 25,
    coinReward: 20
  },

  // MÉDIO
  {
    id: 'medio_1',
    title: 'Bifurcação de Caminhos',
    description: 'Estude o comando condicional IF e ELSE para tomada de ações complexas.',
    difficulty: 'medio',
    challengesCount: 4,
    icon: 'GitFork',
    xpReward: 30,
    coinReward: 25
  },
  {
    id: 'medio_2',
    title: 'Repetição Infatigável',
    description: 'Crie Loops eficientes com FOR e WHILE e poupe trabalho manual.',
    difficulty: 'medio',
    challengesCount: 4,
    icon: 'RefreshCw',
    xpReward: 35,
    coinReward: 25
  },
  {
    id: 'medio_3',
    title: 'Operadores Secretos',
    description: 'Use Comparativos AND, OR e o operador de resto (%) a seu favor.',
    difficulty: 'medio',
    challengesCount: 4,
    icon: 'Percent',
    xpReward: 35,
    coinReward: 30
  },

  // DIFÍCIL
  {
    id: 'dificil_1',
    title: 'Reino dos Arrays',
    description: 'Estruture dados organizados em listas e domine manipulação de índices.',
    difficulty: 'dificil',
    challengesCount: 4,
    icon: 'Layers',
    xpReward: 40,
    coinReward: 35
  },
  {
    id: 'dificil_2',
    title: 'Super Funções',
    description: 'Declare blocos reutilizáveis de código com parâmetros e retornos úteis.',
    difficulty: 'dificil',
    challengesCount: 4,
    icon: 'Code2',
    xpReward: 45,
    coinReward: 35
  },
  {
    id: 'dificil_3',
    title: 'Recursão & Debugging',
    description: 'Chame funções de dentro de si mesmas e depure erros de lógica hardcore.',
    difficulty: 'dificil',
    challengesCount: 4,
    icon: 'Bug',
    xpReward: 50,
    coinReward: 40
  }
];

export const CHALLENGES: Challenge[] = [
  // LESSON: facil_1 (Variáveis e Caixa Forte)
  {
    id: 'c_facil_1_1',
    type: 'multiple_choice',
    difficulty: 'facil',
    title: 'Declarando Variáveis',
    question: 'Qual das alternativas abaixo é a forma clássica de declarar uma variável mutável em JavaScript modernizado?',
    options: ['let nome = "Bit";', 'constant nome = "Bit";', 'let "Bit" = nome;', 'nome := "Bit";'],
    correctAnswer: 'let nome = "Bit";',
    explanation: 'Em JS moderno, "let" declara variáveis cujos valores podem ser reatribuídos posteriormente.'
  },
  {
    id: 'c_facil_1_2',
    type: 'fill_blank',
    difficulty: 'facil',
    title: 'Criação em Python',
    question: 'Em Python, não usamos palavras-chave para criar variáveis. Preencha a lacuna para criar uma variável chamada "xp" com o número 150.',
    options: ['=', '==', 'new', ':='],
    codeSnippet: 'xp ___ 150',
    correctAnswer: '=',
    explanation: 'O sinal de igual único (=) é o operador de atribuição que guarda o valor 150 dentro da variável.'
  },
  {
    id: 'c_facil_1_3',
    type: 'drag_order',
    difficulty: 'facil',
    title: 'Montando Alerta',
    question: 'Ordene as peças para juntar o nome e exibir na tela "Olá, Bit":',
    codeSnippet: '// JavaScript',
    options: ['let usuario = "Bit";', 'console.log(', '"Olá, " + usuario', ');'],
    correctAnswer: ['let usuario = "Bit";', 'console.log(', '"Olá, " + usuario', ');'],
    explanation: 'Primeiro criamos a variável usuario e depois passamos a concatenação como parâmetro para console.log.'
  },
  {
    id: 'c_facil_1_4',
    type: 'boolean',
    difficulty: 'facil',
    title: 'Reatribuição Segura',
    question: 'Se criarmos uma variável com "const" em JavaScript (por exemplo: const pi = 3.14), podemos mudar o valor dela para 3 na linha de baixo?',
    options: ['Verdadeiro', 'Falso'],
    correctAnswer: 'Falso',
    explanation: '"const" define uma constante, o que significa que seu valor é protegido e não pode ser reatribuído após a criação.'
  },

  // LESSON: facil_2 (Tipos no Computador)
  {
    id: 'c_facil_2_1',
    type: 'multiple_choice',
    difficulty: 'facil',
    title: 'Identificando Strings',
    question: 'Como a maioria das linguagens de programação sabe que um valor é uma String (texto) e não um comando?',
    options: [
      'O valor é cercado por aspas simples ou duplas. Ex: "Olá"',
      'O valor começa com a letra maiúscula obrigatoriamente.',
      'O valor é colocado dentro de colchetes. Ex: [Olá]',
      'O compilador adivinha pelo tom da palavra.'
    ],
    correctAnswer: 'O valor é cercado por aspas simples ou duplas. Ex: "Olá"',
    explanation: 'Aspas demarcam literais de string para que o interpretador saiba que aquilo é texto puro.'
  },
  {
    id: 'c_facil_2_2',
    type: 'fill_blank',
    difficulty: 'facil',
    title: 'Tipo Float/Real',
    question: 'Em programação, números quebrados (com casas decimais) são chamados de Float (ponto flutuante). Qual caractere separa os decimais?',
    options: ['.', ',', ';', '/'],
    codeSnippet: 'preco = 19___90',
    correctAnswer: '.',
    explanation: 'No padrão internacional de programação, usa-se o ponto (.) e nunca a vírgula para separar as casas decimais.'
  },
  {
    id: 'c_facil_2_3',
    type: 'drag_order',
    difficulty: 'facil',
    title: 'Organizador de Tipos',
    question: 'Ordene as variáveis partindo da String até o Boolean:',
    options: ['nome = "Ruby";', 'idade = 26;', 'ativo = true;'],
    correctAnswer: ['nome = "Ruby";', 'idade = 26;', 'ativo = true;'],
    explanation: '"Ruby" é String, 26 é um Inteiro e true é um Boolean.'
  },
  {
    id: 'c_facil_2_4',
    type: 'boolean',
    difficulty: 'facil',
    title: 'Diferença sutil',
    question: 'O valor 42 (um número inteiro) é exatamente do mesmo tipo que "42" (com aspas)?',
    options: ['Verdadeiro', 'Falso'],
    correctAnswer: 'Falso',
    explanation: '42 é um tipo do tipo numérico (Number/Integer), enquanto "42" é tratado como texto puro (String).'
  },

  // LESSON: facil_3 (Verdadeiro ou Falso)
  {
    id: 'c_facil_3_1',
    type: 'multiple_choice',
    difficulty: 'facil',
    title: 'Origem do Booleano',
    question: 'Quais são os únicos valores válidos que um tipo de dado Booleano pode assumir no código?',
    options: ['true ou false', '0, 1 ou 2', 'Sim, Não ou Talvez', 'Qualquer palavra menor que 5 letras'],
    correctAnswer: 'true ou false',
    explanation: 'Booleanos representam lógica binária: verdadeiro (true) ou falso (false).'
  },
  {
    id: 'c_facil_3_2',
    type: 'boolean',
    difficulty: 'facil',
    title: 'Operação de Comparação',
    question: 'A expressão (10 > 5) em qualquer linguagem resolve para o valor booleano "true".',
    options: ['Verdadeiro', 'Falso'],
    correctAnswer: 'Verdadeiro',
    explanation: '10 de fato é maior que 5, logo a expressão resulta em verdadeiro (true).'
  },
  {
    id: 'c_facil_3_3',
    type: 'fill_blank',
    difficulty: 'facil',
    title: 'Igualdade em JavaScript',
    question: 'Qual operador de igualdade estrita verifica se dois valores e seus tipos são idênticos em JS?',
    options: ['===', '==', '=', '!='],
    codeSnippet: 'if (tipo ___ "administrador")',
    correctAnswer: '===',
    explanation: 'O operador "===" compara tanto o valor quanto o tipo do dado, evitando conversões implícitas indesejadas.'
  },
  {
    id: 'c_facil_3_4',
    type: 'drag_order',
    difficulty: 'facil',
    title: 'Inversor Lógico',
    question: 'Ordene o código para armazenar o oposto de "ligado":',
    options: ['const ligado = true;', 'const desligado =', '!ligado;'],
    correctAnswer: ['const ligado = true;', 'const desligado =', '!ligado;'],
    explanation: 'O operador de exclamação (!) inverte um booleano. Se "ligado" é true, "!ligado" resolve para false.'
  },

  // LESSON: medio_1 (Bifurcação de Caminhos - IF/ELSE)
  {
    id: 'c_medio_1_1',
    type: 'multiple_choice',
    difficulty: 'medio',
    title: 'Para onde vai a decisão?',
    question: 'O que acontecerá ao executar o código abaixo?',
    codeSnippet: `let bateria = 15;
if (bateria > 20) {
  console.log("Normal");
} else {
  console.log("Carregar");
}`,
    options: ['Escreve "Carregar"', 'Escreve "Normal"', 'Escreve os dois textos', 'Dá erro de sintaxe'],
    correctAnswer: 'Escreve "Carregar"',
    explanation: 'Como 15 não é maior que 20, o bloco "if" é ignorado e o fluxo executa o bloco alternativo "else".'
  },
  {
    id: 'c_medio_1_2',
    type: 'fill_blank',
    difficulty: 'medio',
    title: 'Se não, se...',
    question: 'Desejamos testar múltiplas condições sequenciais. Qual palavra-chave completa a lacuna em Python?',
    options: ['elif', 'else if', 'elseif', 'or if'],
    codeSnippet: `if nota >= 9:
    print("A")
___ nota >= 7:
    print("B")
else:
    print("C")`,
    correctAnswer: 'elif',
    explanation: 'Em Python, a aglutinação de "else if" é escrita exclusivamente como "elif".'
  },
  {
    id: 'c_medio_1_3',
    type: 'drag_order',
    difficulty: 'medio',
    title: 'Fluxo Compilado',
    question: 'Ordene o script JavaScript para dar desconto baseado na idade:',
    options: [
      'let idade = 65;',
      'if (idade >= 60) {',
      '  desconto = true;',
      '} else { desconto = false; }'
    ],
    correctAnswer: [
      'let idade = 65;',
      'if (idade >= 60) {',
      '  desconto = true;',
      '} else { desconto = false; }'
    ],
    explanation: 'Estruturação ideal de condicional com declaração prévia da variável idade.'
  },
  {
    id: 'c_medio_1_4',
    type: 'boolean',
    difficulty: 'medio',
    title: 'Escopos de Variáveis',
    question: 'Se declararmos uma variável dentro das chaves de um bloco "if" usando let (let segredo = 42), ela pode ser acessada livremente no final do script fora do "if".',
    options: ['Verdadeiro', 'Falso'],
    correctAnswer: 'Falso',
    explanation: 'Variáveis declaradas com let ou const têm escopo de bloco e deixam de existir fora de suas respectivas chaves {}.'
  },

  // LESSON: medio_2 (Repetição Infatigável - LOOPS)
  {
    id: 'c_medio_2_1',
    type: 'multiple_choice',
    difficulty: 'medio',
    title: 'Contagem Inteligente',
    question: 'Quantas vezes o bloco interno deste loop em JS será executado?',
    codeSnippet: `for (let i = 0; i < 3; i++) {
  console.log("Oi");
}`,
    options: ['3 vezes', '2 vezes', '4 vezes', 'Infinitas vezes'],
    correctAnswer: '3 vezes',
    explanation: 'O loop começa com i = 0, roda para 0, 1 e 2. Quando i passa a ser 3, a condição (3 < 3) falha e ele encerra.'
  },
  {
    id: 'c_medio_2_2',
    type: 'fill_blank',
    difficulty: 'medio',
    title: 'Loop com Condição',
    question: 'Preencha com a instrução do loop que roda repetidamente ENQUANTO a condição for verdadeira.',
    options: ['while', 'for', 'loop', 'until'],
    codeSnippet: `var vidas = 5;
______ (vidas > 0) {
  jogar();
  vidas--;
}`,
    correctAnswer: 'while',
    explanation: 'O "while" testa a condição de controle antes de cada iteração do seu bloco.'
  },
  {
    id: 'c_medio_2_3',
    type: 'drag_order',
    difficulty: 'medio',
    title: 'Somatória Incremental',
    question: 'Ordene o código Python para somar números de 1 a 3 no acumulador:',
    options: ['soma = 0', 'for n in [1, 2, 3]:', '    soma = soma + n', 'print(soma)'],
    correctAnswer: ['soma = 0', 'for n in [1, 2, 3]:', '    soma = soma + n', 'print(soma)'],
    explanation: 'Fórmula clássica de acumulação iteradora de números.'
  },
  {
    id: 'c_medio_2_4',
    type: 'boolean',
    difficulty: 'medio',
    title: 'Loop Infinito',
    question: 'Se criarmos o comando `while (true) {}` sem nenhum mecanismo interno de interrupção (break), o programa travará em loop infinito.',
    options: ['Verdadeiro', 'Falso'],
    correctAnswer: 'Verdadeiro',
    explanation: 'Como a condição é sempre verdadeira, o loop nunca para, exaurindo a CPU do navegador ou servidor.'
  },

  // LESSON: medio_3 (Operadores Secretos)
  {
    id: 'c_medio_3_1',
    type: 'multiple_choice',
    difficulty: 'medio',
    title: 'Entendendo o Módulo',
    question: 'Qual o resultado de `13 % 5` em termos de computação?',
    options: ['3', '2', '2.6', '0'],
    correctAnswer: '3',
    explanation: '13 dividido por 5 resulta em 2 (inteiro), sobrando 3 de resto. O operador % retorna justamente esse resto.'
  },
  {
    id: 'c_medio_3_2',
    type: 'fill_blank',
    difficulty: 'medio',
    title: 'Ambos de Acordo',
    question: 'Para testar se duas condições são verdadeiras juntas, usamos o operador AND lógico. Qual símbolo representa isso em JavaScript?',
    options: ['&&', '||', 'and', '&'],
    codeSnippet: 'if (usuarioValido ___ senhaValida)',
    correctAnswer: '&&',
    explanation: '"&&" é o operador binário que resulta em true apenas se ambos os lados forem verdadeiros.'
  },
  {
    id: 'c_medio_3_3',
    type: 'drag_order',
    difficulty: 'medio',
    title: 'Alternativa OR',
    question: 'Ordene os blocos para aceitar entrada de Estudante OU Pessoas Idosas:',
    options: [
      'if (estudante ||',
      'idoso) {',
      '  liberarEntrada();',
      '}'
    ],
    correctAnswer: [
      'if (estudante ||',
      'idoso) {',
      '  liberarEntrada();',
      '}'
    ],
    explanation: 'O operador or (||) precisa de apenas uma das condições para liberar o acesso.'
  },
  {
    id: 'c_medio_3_4',
    type: 'boolean',
    difficulty: 'medio',
    title: 'Operador de Diferença',
    question: 'O operador `!=` (em linguagens como Python ou C#) serve para conferir se um valor é DIFERENTE de outro.',
    options: ['Verdadeiro', 'Falso'],
    correctAnswer: 'Verdadeiro',
    explanation: 'O símbolo de exclamação seguido de igual (!=) lê-se como "não igual" ou "diferente".'
  },

  // LESSON: dificil_1 (Reino dos Arrays/Listas)
  {
    id: 'c_dificil_1_1',
    type: 'multiple_choice',
    difficulty: 'dificil',
    title: 'Primeiro Elemento',
    question: 'Se criarmos a lista `frutas = ["Maçã", "Uva", "Banana"]`, qual posição (índice) acessa o item "Maçã"?',
    options: ['frutas[0]', 'frutas[1]', 'frutas["primeira"]', 'frutas.first()'],
    correctAnswer: 'frutas[0]',
    explanation: 'A indexação de arrays na vasta maioria das linguagens de programação inicia-se no número zero (0).'
  },
  {
    id: 'c_dificil_1_2',
    type: 'fill_blank',
    difficulty: 'dificil',
    title: 'Adicionando Itens',
    question: 'Qual método é usado em JavaScript para adicionar dinamicamente uma nova fruta ao FINAL do array?',
    options: ['push', 'add', 'append', 'insert'],
    codeSnippet: 'frutas.____("Abacaxi");',
    correctAnswer: 'push',
    explanation: 'O método push() insere um ou mais elementos no fim de um array e retorna o novo comprimento dele.'
  },
  {
    id: 'c_dificil_1_3',
    type: 'drag_order',
    difficulty: 'dificil',
    title: 'Ordenação Manual',
    question: 'Ordene o código para saber quantos itens existem em um vetor e imprimir:',
    options: [
      'const compras = ["Arroz", "Feijão"];',
      'let total = compras.length;',
      'console.log(total);'
    ],
    correctAnswer: [
      'const compras = ["Arroz", "Feijão"];',
      'let total = compras.length;',
      'console.log(total);'
    ],
    explanation: 'length é a propriedade que guarda a contagem de posições do array.'
  },
  {
    id: 'c_dificil_1_4',
    type: 'boolean',
    difficulty: 'dificil',
    title: 'Vetores Multidimensionais',
    question: 'Um array pode conter outros arrays como elementos internos (Matrizes), acessados como `matriz[linha][coluna]`.',
    options: ['Verdadeiro', 'Falso'],
    correctAnswer: 'Verdadeiro',
    explanation: 'Isto é conhecido como arrays multidimensionais ou matrizes, essenciais para tabelas e jogos (ex: xadrez).'
  },

  // LESSON: dificil_2 (Super Funções)
  {
    id: 'c_dificil_2_1',
    type: 'multiple_choice',
    difficulty: 'dificil',
    title: 'Assinatura e Escopo',
    question: 'No código a seguir, o que faz a palavra-chave "return"?',
    codeSnippet: `function calcularQuadrado(n) {
  return n * n;
}`,
    options: [
      'Envia o valor calculado de volta para quem chamou a função e interrompe o bloco',
      'Imprime o resultado na tela do console temporariamente',
      'Serve para repetir a função 5 vezes seguidas',
      'Deleta o parâmetro n do computador'
    ],
    correctAnswer: 'Envia o valor calculado de volta para quem chamou a função e interrompe o bloco',
    explanation: '"return" devolve o resultado útil de processos internos e encerra a execução daquela sub-rotina imediatamente.'
  },
  {
    id: 'c_dificil_2_2',
    type: 'fill_blank',
    difficulty: 'dificil',
    title: 'Função de Seta (Arrow)',
    question: 'Complete a abreviação moderna de função de seta (Arrow Function) em JavaScript:',
    options: ['=>', '->', ':=', '=>:'],
    codeSnippet: 'const dobrar = (x) ___ x * 2;',
    correctAnswer: '=>',
    explanation: 'O operador "=>" indica uma arrow function que implicitamente retorna a expressão sem chaves.'
  },
  {
    id: 'c_dificil_2_3',
    type: 'drag_order',
    difficulty: 'dificil',
    title: 'Inoculação de Funções',
    question: 'Ordene a chamada para executar a função calcular e exibir o produto dela:',
    options: [
      'function triplo(num) { return num * 3; }',
      'const calculo = triplo(10);',
      'console.log(calculo);'
    ],
    correctAnswer: [
      'function triplo(num) { return num * 3; }',
      'const calculo = triplo(10);',
      'console.log(calculo);'
    ],
    explanation: 'Declaramos triplo, passamos 10 (retorna 30) e gravamos em calculo antes do print.'
  },
  {
    id: 'c_dificil_2_4',
    type: 'boolean',
    difficulty: 'dificil',
    title: 'Parâmetros Vazios',
    question: 'Uma função em JavaScript obrigatoriamente precisa de pelo menos 1 parâmetro (argumento) para poder ser declarada e executada.',
    options: ['Verdadeiro', 'Falso'],
    correctAnswer: 'Falso',
    explanation: 'Você pode perfeitamente ter funções sem nenhum parâmetro, como `function dizerOi() { return "Oi"; }`.'
  },

  // LESSON: dificil_3 (Recursão & Debugging)
  {
    id: 'c_dificil_3_1',
    type: 'multiple_choice',
    difficulty: 'dificil',
    title: 'O que é Recursão?',
    question: 'A recursividade ocorre em qual situação específica no desenvolvimento?',
    options: [
      'Quando uma função chama a si mesma recursivamente até atingir um caso base',
      'Quando instalamos bibliotecas clonadas do GitHub',
      'Sempre que usamos loops "for" com nomes estranhos',
      'Quando duas variáveis têm exatamente o mesmo nome'
    ],
    correctAnswer: 'Quando uma função chama a si mesma recursivamente até atingir um caso base',
    explanation: 'Recursão é o método onde a resolução de um problema depende de sub-casos dele mesmo, invocando a si própria.'
  },
  {
    id: 'c_dificil_3_2',
    type: 'boolean',
    difficulty: 'dificil',
    title: 'Estouro de Pilha',
    question: 'Se uma função recursiva nunca encontrar seu "caso base" (parada), ocorrerá um erro fatal de "Stack Overflow" (estouro de pilha).',
    options: ['Verdadeiro', 'Falso'],
    correctAnswer: 'Verdadeiro',
    explanation: 'O computador gastará toda a memória reservada de chamadas pendentes (Call Stack), quebrando a aplicação.'
  },
  {
    id: 'c_dificil_3_3',
    type: 'fill_blank',
    difficulty: 'dificil',
    title: 'Fatorial Recursivo',
    question: 'Qual caso base completa a função de Fatorial para parar quando número atingir zero?',
    options: ['1', '0', 'fat(n)', 'n'],
    codeSnippet: `function fat(n) {
  if (n === 0) return ___;
  return n * fat(n - 1);
}`,
    correctAnswer: '1',
    explanation: 'O fatorial de zero (0!) é matematicamente 1, servindo de parada excelente para multiplicar os recursivos atrás.'
  },
  {
    id: 'c_dificil_3_4',
    type: 'drag_order',
    difficulty: 'dificil',
    title: 'Depurando a Lógica',
    question: 'Ordene o rastreamento ideal de console para identificar o bug de escopo do contador:',
    options: [
      'let contagem = 10;',
      'console.log("Antes:", contagem);',
      'contagem = contagem + 5;',
      'console.log("Depois:", contagem);'
    ],
    correctAnswer: [
      'let contagem = 10;',
      'console.log("Antes:", contagem);',
      'contagem = contagem + 5;',
      'console.log("Depois:", contagem);'
    ],
    explanation: 'Usar console.logs estratégicos é um método primordial de depuração rápida (debugging) manual.'
  }
];

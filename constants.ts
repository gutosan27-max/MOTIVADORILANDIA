
import { Level, Mission } from './types';

export const MISSIONS: Mission[] = [
  {
    id: 1,
    day: 1,
    title: 'Regra dos 5 Minutos',
    description: 'Trabalhe exatamente 5 minutos sem interrupções no seu projeto principal. O objetivo é vencer a inércia.',
    points: { foco: 10, acao: 5, execucao: 5, consistencia: 0 },
    category: 'Foco',
    bookChapter: 'Capítulo 1: O Início'
  },
  {
    id: 2,
    day: 2,
    title: 'Filtro do Boleto',
    description: 'Hoje, ignore uma opinião negativa de alguém que não paga seus boletos. Mantenha o foco no seu objetivo.',
    points: { foco: 5, acao: 15, execucao: 0, consistencia: 5 },
    category: 'Ação',
    bookChapter: 'Capítulo 3: Blindagem Mental'
  },
  {
    id: 3,
    day: 3,
    title: 'Mentalidade de Dono',
    description: 'Calcule o valor real da sua hora de trabalho. Divida seu lucro mensal pelas horas trabalhadas.',
    points: { foco: 5, acao: 5, execucao: 20, consistencia: 0 },
    category: 'Finanças',
    bookChapter: 'Capítulo 5: O Valor do Tempo'
  },
  {
    id: 4,
    day: 4,
    title: 'Primeira Oferta',
    description: 'Poste algo (stories, linkedin ou mensagem direta) oferecendo sua solução ou serviço para alguém.',
    points: { foco: 0, acao: 20, execucao: 15, consistencia: 10 },
    category: 'Vendas',
    bookChapter: 'Capítulo 8: A Arte da Oferta'
  },
  {
    id: 5,
    day: 5,
    title: 'Ambiente de Topo',
    description: 'Organize sua mesa de trabalho. Um ambiente limpo reflete uma mente organizada.',
    points: { foco: 10, acao: 0, execucao: 10, consistencia: 5 },
    category: 'Ambiente',
    bookChapter: 'Capítulo 2: Estrutura'
  },
  {
      id: 6,
      day: 6,
      title: 'Diga Não',
      description: 'Recuse um compromisso ou tarefa que não contribui para o seu objetivo principal de longo prazo.',
      points: { foco: 20, acao: 10, execucao: 0, consistencia: 0 },
      category: 'Foco'
  },
  {
      id: 7,
      day: 7,
      title: 'Revisão Semanal',
      description: 'Analise o que você executou nesta primeira semana e defina a meta principal da próxima.',
      points: { foco: 10, acao: 5, execucao: 10, consistencia: 30 },
      category: 'Execução'
  }
  // ... can be expanded to 30
];

export const MOTIVATIONAL_PHRASES = [
  "Donos não adiam. Eles executam.",
  "Sua micro-vitória de hoje é o alicerce da sua liberdade de amanhã.",
  "O mercado não paga por intenção, paga por resultado.",
  "Vença a si mesmo e o mundo será pequeno para você.",
  "Consistência é o que transforma o comum em extraordinário."
];

export const LEVEL_THRESHOLDS = [
  { level: Level.INICIANTE, min: 0 },
  { level: Level.EM_ACELERACAO, min: 150 },
  { level: Level.MENTALIDADE_DE_DONO, min: 500 },
  { level: Level.TOPO, min: 1200 }
];

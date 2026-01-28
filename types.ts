
export enum Level {
  INICIANTE = 'Iniciante',
  EM_ACELERACAO = 'Em Aceleração',
  MENTALIDADE_DE_DONO = 'Mentalidade de Dono',
  TOPO = 'Topo'
}

export interface Mission {
  id: number;
  day: number;
  title: string;
  description: string;
  points: {
    foco: number;
    acao: number;
    execucao: number;
    consistencia: number;
  };
  category: 'Foco' | 'Ação' | 'Execução' | 'Ambiente' | 'Finanças' | 'Vendas';
  bookChapter?: string;
}

export interface UserStats {
  points: number;
  streak: number;
  completedDays: number[];
  level: Level;
  lastCompletedDate: string | null;
}

export interface Message {
  role: 'user' | 'model';
  text: string;
}

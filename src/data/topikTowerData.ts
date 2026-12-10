import { TOPIKLevel } from '../types';

export interface TopikFloor {
  level: TOPIKLevel;
  title: string;
  subtitle: string;
  description: string;
  color: string;
  questions: {
    id: string;
    prompt: string;
    koreanText?: string;
    options: string[];
    correctIndex: number;
    explanation: string;
  }[];
}

export const topikTowerFloors: TopikFloor[] = [
  {
    level: 'TOPIK 1',
    title: 'Nivel 1 — Principiante A1',
    subtitle: '초급 1급',
    description: 'Vocabulario cotidiano, partículas básicas y presente/pasado.',
    color: 'from-emerald-500 to-green-600',
    questions: [
      {
        id: 't1-q1',
        prompt: 'Elige la partícula correcta: 저는 매일 아침 빵___ 먹어요.',
        options: ['을', '를', '에', '에서'],
        correctIndex: 0,
        explanation: '빵 (pan) termina en consonante (batchim ㅇ), por eso usa 을.'
      },
      {
        id: 't1-q2',
        prompt: '¿Qué significa "어디에서 친구를 만나요?"?',
        koreanText: '어디에서 친구를 만나요?',
        options: [
          '¿Dónde te reúnes con tu amigo?',
          '¿Cuándo viene tu amigo?',
          '¿Quién es tu amigo?',
          '¿Por qué vas con tu amigo?'
        ],
        correctIndex: 0,
        explanation: '어디에서 significa "¿en dónde?" y 만나요 es "reunirse / encontrarse".'
      }
    ]
  },
  {
    level: 'TOPIK 2',
    title: 'Nivel 2 — Principiante Alto A2',
    subtitle: '초급 2급',
    description: 'Conectores, planes futuros, compras y expresiones de cortesía.',
    color: 'from-sky-500 to-blue-600',
    questions: [
      {
        id: 't2-q1',
        prompt: 'Completa: 시간이 없___ 택시를 탔어요. (Como no tenía tiempo, tomé un taxi)',
        options: ['어서', '지만', '고', '면'],
        correctIndex: 0,
        explanation: '없다 + -어서 = 없어서 (porque no tenía / no hay).'
      },
      {
        id: 't2-q2',
        prompt: '¿Qué significa "한국어를 잘하고 싶어요"?',
        koreanText: '한국어를 잘하고 싶어요',
        options: [
          'Quiero hablar bien coreano.',
          'Puedo hablar coreano.',
          'Estudié coreano ayer.',
          'No entiendo coreano.'
        ],
        correctIndex: 0,
        explanation: '-고 싶어요 expresa deseo ("quiero...").'
      }
    ]
  },
  {
    level: 'TOPIK 3',
    title: 'Nivel 3 — Intermedio B1',
    subtitle: '중급 3급',
    description: 'Estilo indirecto, experiencia (-아/어 보다) y suposiciones.',
    color: 'from-purple-500 to-indigo-600',
    questions: [
      {
        id: 't3-q1',
        prompt: '¿Qué expresa "김치를 만들어 본 적이 있어요"?',
        koreanText: '김치를 만들어 본 적이 있어요',
        options: [
          'He probado / tenido la experiencia de hacer kimchi.',
          'Tengo que hacer kimchi hoy.',
          'No me gusta el kimchi.',
          'Voy a comprar kimchi.'
        ],
        correctIndex: 0,
        explanation: '-아/어 본 적이 있다 significa "haber tenido la experiencia de hacer algo".'
      }
    ]
  }
];

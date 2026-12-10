export interface TheoryExample {
  korean: string;
  romanization: string;
  spanish: string;
}

export interface TheorySection {
  id: string;
  unitId: number;
  title: string;
  koreanSubtitle: string;
  summary: string;
  keyPoints: string[];
  examples: TheoryExample[];
}

export const theorySections: TheorySection[] = [
  {
    id: 'theory-u0',
    unitId: 0,
    title: 'Unidad 0: Cómo funciona el Hangul (한글)',
    koreanSubtitle: '자음과 모음의 결합',
    summary: 'El Hangul no se escribe letra por letra en línea recta, sino agrupado en bloques silábicos. Cada bloque representa una sílaba y siempre comienza con una consonante (o ㅇ muda).',
    keyPoints: [
      'Estructura mínima: Consonante inicial + Vocal (ej. ㄱ + ㅏ = 가).',
      'Si la vocal es vertical (ㅏ, ㅓ, ㅣ), la consonante va a la izquierda: 가, 나, 마.',
      'Si la vocal es horizontal (ㅗ, ㅜ, ㅡ), la consonante va arriba: 고, 노, 무.',
      'Si hay consonante final (받침 / Batchim), siempre se coloca debajo: 한, 국, 밥.'
    ],
    examples: [
      { korean: '가 (ㄱ + ㅏ)', romanization: 'ga', spanish: 'Consonante + vocal vertical' },
      { korean: '고 (ㄱ + ㅗ)', romanization: 'go', spanish: 'Consonante + vocal horizontal' },
      { korean: '한 (ㅎ + ㅏ + ㄴ)', romanization: 'han', spanish: 'Sílaba con Batchim (ㄴ)' }
    ]
  },
  {
    id: 'theory-u1',
    unitId: 1,
    title: 'Unidad 1: Ser (이에요 / 예요) y Partículas de Tema',
    koreanSubtitle: '은/는 & 이에요/예요',
    summary: 'En coreano el verbo siempre va al final de la oración. Para decir "A es B", se añade 이에요 (después de consonante) o 예요 (después de vocal) directamente al sustantivo.',
    keyPoints: [
      '은 se usa tras consonante (이것은), 는 tras vocal (저는).',
      '이에요 se usa tras consonante: 학생이에요 (Soy estudiante).',
      '예요 se usa tras vocal: 친구예요 (Es mi amigo).'
    ],
    examples: [
      { korean: '저는 학생이에요.', romanization: 'Jeoneun haksaengieyo.', spanish: 'Yo soy estudiante.' },
      { korean: '이것은 커피예요.', romanization: 'Igeoseun keopiyeyo.', spanish: 'Esto es café.' }
    ]
  },
  {
    id: 'theory-u2',
    unitId: 2,
    title: 'Unidad 2: Presente Educado (-아요 / -어요) y Lugares',
    koreanSubtitle: '현재 시제와 장소 조사',
    summary: 'Para conjugar verbos en presente educado, quita 다 de la forma diccionario y mira la última vocal de la raíz.',
    keyPoints: [
      'Si la última vocal es ㅏ o ㅗ → agrega -아요 (가다 → 가요, 보다 → 봐요).',
      'Para cualquier otra vocal → agrega -어요 (먹다 → 먹어요, 마시다 → 마셔요).',
      'Los verbos con 하다 siempre cambian a 해요 (공부하다 → 공부해요).',
      'Usa 에 para destino (학교에 가요) y 에서 para lugar donde ocurre la acción (학교에서 공부해요).'
    ],
    examples: [
      { korean: '카페에서 커피를 마셔요.', romanization: 'Kapeeseo keopireul masyeoyo.', spanish: 'Tomo café en la cafetería.' },
      { korean: '학교에 가요.', romanization: 'Hakgyoe gayo.', spanish: 'Voy a la escuela.' }
    ]
  },
  {
    id: 'theory-u3',
    unitId: 3,
    title: 'Unidad 3: Pasado (-았어요 / -었어요) y Futuro',
    koreanSubtitle: '과거와 미래 시제',
    summary: 'El pasado sigue la misma regla de armonía vocálica que el presente, añadiendo -았어요, -었어요 o 했어요.',
    keyPoints: [
      'ㅏ / ㅗ → -았어요 (가다 → 갔어요, 오다 → 왔어요).',
      'Otras vocales → -었어요 (먹다 → 먹었어요).',
      '하다 → 했어요 (공부하다 → 공부했어요).',
      'Futuro / Planes: -(으)ㄹ 거예요 (내일 갈 거예요 = Mañana iré).'
    ],
    examples: [
      { korean: '어제 영화를 봤어요.', romanization: 'Eoje yeonghwareul bwasseoyo.', spanish: 'Ayer vi una película.' },
      { korean: '주말에 여행할 거예요.', romanization: 'Jumare yeohaenghal geoyeyo.', spanish: 'El fin de semana voy a viajar.' }
    ]
  },
  {
    id: 'theory-u4',
    unitId: 4,
    title: 'Unidad 4: Conectores TOPIK (-아/어서, -지만, -아/어도 되다)',
    koreanSubtitle: 'TOPIK 필수 문법',
    summary: 'En TOPIK I y II es clave conectar ideas con naturalidad usando conectores causales, contrastivos y expresiones de permiso.',
    keyPoints: [
      '-아/어서: "porque / así que" (No se conjuga en pasado antes de -서).',
      '-지만: "pero / aunque" (비싸지만 맛있어요 = Es caro pero delicioso).',
      '-아/어도 되다: "¿Está bien si...? / Se puede..." (여기에 앉아도 돼요?).'
    ],
    examples: [
      { korean: '비가 와서 집에 있어요.', romanization: 'Biga waseo jibe isseoyo.', spanish: 'Como llueve, estoy en casa.' },
      { korean: '여기에 앉아도 돼요?', romanization: 'Yeogie anjado dwaeyo?', spanish: '¿Puedo sentarme aquí?' }
    ]
  }
];

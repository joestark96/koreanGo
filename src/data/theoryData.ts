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
    summary: 'El Hangul se escribe en bloques silábicos. Cada bloque representa una sílaba y siempre comienza con una consonante (o ㅇ muda).',
    keyPoints: [
      'Estructura mínima: Consonante inicial + Vocal (ㄱ + ㅏ = 가).',
      'Vocales verticales (ㅏ, ㅓ, ㅣ): consonante a la izquierda (가, 나, 마).',
      'Vocales horizontales (ㅗ, ㅜ, ㅡ): consonante arriba (고, 노, 무).',
      'Batchim (받침): consonante final siempre debajo (한, 국, 밥).'
    ],
    examples: [
      { korean: '가', romanization: 'ga', spanish: 'ㄱ + ㅏ (vocal vertical)' },
      { korean: '고', romanization: 'go', spanish: 'ㄱ + ㅗ (vocal horizontal)' },
      { korean: '한', romanization: 'han', spanish: 'ㅎ + ㅏ + ㄴ (con Batchim)' }
    ]
  },
  {
    id: 'theory-u1',
    unitId: 1,
    title: 'Unidad 1: Ser (이에요 / 예요) y Posesión (있어요)',
    koreanSubtitle: '은/는, 이에요/예요, 있어요/없어요',
    summary: 'En coreano el verbo siempre va al final. Para decir "A es B", añade 이에요 (tras consonante) o 예요 (tras vocal).',
    keyPoints: [
      '은 tras consonante (이것은), 는 tras vocal (저는).',
      '이에요 tras consonante: 학생이에요 (Soy estudiante).',
      '예요 tras vocal: 친구예요 (Es mi amigo).',
      '있어요 / 없어요 expresan existencia o posesión ("hay / tengo").'
    ],
    examples: [
      { korean: '저는 학생이에요.', romanization: 'Jeoneun haksaengieyo.', spanish: 'Yo soy estudiante.' },
      { korean: '시간이 있어요.', romanization: 'Sigani isseoyo.', spanish: 'Tengo tiempo.' }
    ]
  },
  {
    id: 'theory-u2',
    unitId: 2,
    title: 'Unidad 2: Presente (-아요 / -어요), Lugares y Números',
    koreanSubtitle: '현재 시제와 장소 조사',
    summary: 'Quita 다 de la forma diccionario y mira la última vocal de la raíz para conjugar en presente educado.',
    keyPoints: [
      'Última vocal ㅏ o ㅗ → -아요 (가다 → 가요, 보다 → 봐요).',
      'Otras vocales → -어요 (먹다 → 먹어요, 마시다 → 마셔요).',
      'Verbos con 하다 → 해요 (공부하다 → 공부해요).',
      '에 = destino/hora; 에서 = lugar donde ocurre la acción.',
      'Horas (시) usan números nativos; minutos (분) usan sino-coreanos.'
    ],
    examples: [
      { korean: '카페에서 커피를 마셔요.', romanization: 'Kapeeseo keopireul masyeoyo.', spanish: 'Tomo café en la cafetería.' },
      { korean: '세 시 십 분에 만나요.', romanization: 'Se si sip bune mannayo.', spanish: 'Nos vemos a las 3:10.' }
    ]
  },
  {
    id: 'theory-u3',
    unitId: 3,
    title: 'Unidad 3: Familia, Comida e Irregulares en ㅂ',
    koreanSubtitle: '가족, 음식, ㅂ 불규칙',
    summary: 'En Corea los términos familiares distinguen género del hablante. Además, muchos adjetivos de sabor/clima terminan en ㅂ.',
    keyPoints: [
      'Hombre dice 형 (hermano mayor) y 누나 (hermana mayor).',
      'Mujer dice 오빠 (hermano mayor) y 언니 (hermana mayor).',
      'Adjetivos irregulares en ㅂ (맵다, 춥다, 덥다): ㅂ cambia a 우 + 어요 → 매워요, 추워요, 더워요.'
    ],
    examples: [
      { korean: '김치가 조금 매워요.', romanization: 'Gimchiga jogeum maewoyo.', spanish: 'El kimchi está un poco picante.' },
      { korean: '비빔밥 하나 주세요.', romanization: 'Bibimbap hana juseyo.', spanish: 'Deme un bibimbap, por favor.' }
    ]
  },
  {
    id: 'theory-u4',
    unitId: 4,
    title: 'Unidad 4: Pasado (-았어요 / -었어요) y Contadores',
    koreanSubtitle: '과거 시제와 단위 명사',
    summary: 'El pasado sigue la armonía vocálica del presente (-았어요, -었어요, 했어요) y los objetos se cuentan con clasificadores.',
    keyPoints: [
      'ㅏ / ㅗ → -았어요 (가다 → 갔어요, 오다 → 왔어요).',
      'Otras vocales → -었어요 (먹다 → 먹었어요).',
      '하다 → 했어요 (공부하다 → 공부했어요).',
      'Contadores con números nativos: 개 (objetos), 명 (personas), 잔 (tazas), 권 (libros).'
    ],
    examples: [
      { korean: '어제 영화를 봤어요.', romanization: 'Eoje yeonghwareul bwasseoyo.', spanish: 'Ayer vi una película.' },
      { korean: '사과 두 개 주세요.', romanization: 'Sagwa du gae juseyo.', spanish: 'Deme dos manzanas, por favor.' }
    ]
  },
  {
    id: 'theory-u5',
    unitId: 5,
    title: 'Unidad 5: Futuro (-(으)ㄹ 거예요), Transporte y Salud',
    koreanSubtitle: '미래, 교통, 병원',
    summary: 'Expresa planes futuros con -(으)ㄹ 거예요, deseos con -고 싶어요 y medios de transporte con -(으)로.',
    keyPoints: [
      '-(으)ㄹ 거예요: 내일 갈 거예요 (Mañana iré).',
      '-고 싶어요: 한국에 가고 싶어요 (Quiero ir a Corea).',
      '-(으)로: 버스로 가요 (Voy en autobús).',
      '[Parte del cuerpo] + 이/가 아파요 (Me duele...).'
    ],
    examples: [
      { korean: '주말에 여행할 거예요.', romanization: 'Jumare yeohaenghal geoyeyo.', spanish: 'El fin de semana voy a viajar.' },
      { korean: '머리가 아파서 병원에 가요.', romanization: 'Meoriga apaseo byeongwone gayo.', spanish: 'Como me duele la cabeza, voy al hospital.' }
    ]
  },
  {
    id: 'theory-u6',
    unitId: 6,
    title: 'Unidad 6: Conectores TOPIK I (-아/어서, -(으)니까, -아/어도 되다)',
    koreanSubtitle: 'TOPIK I 필수 문법',
    summary: 'Conecta causas, contrastes, permisos y prohibiciones con precisión para el examen TOPIK I.',
    keyPoints: [
      '-아/어서: causa natural (no lleva pasado antes de -서).',
      '-(으)니까: causa con imperativo o sugerencia (-세요).',
      '-아/어도 되다: pedir permiso ("¿puedo...?").',
      '-(으)면 안 되다: prohibición ("no se puede...").',
      '-(으)ㄹ 수 있다/없다: capacidad ("poder / no poder").'
    ],
    examples: [
      { korean: '비가 와서 집에 있어요.', romanization: 'Biga waseo jibe isseoyo.', spanish: 'Como llueve, estoy en casa.' },
      { korean: '사진을 찍어도 돼요?', romanization: 'Sajineul jjigeodo dwaeyo?', spanish: '¿Puedo tomar una foto?' }
    ]
  },
  {
    id: 'theory-u7',
    unitId: 7,
    title: 'Unidad 7: Gramática Intermedia TOPIK II',
    koreanSubtitle: 'TOPIK II 중급 문법',
    summary: 'Expresa experiencias vividas, obligaciones, acciones simultáneas y estilo indirecto.',
    keyPoints: [
      '-아/어 본 적이 있다: haber tenido la experiencia de hacer algo.',
      '-아/어야 하다: obligación ("tener que...").',
      '-(으)면서: dos acciones simultáneas ("mientras...").',
      '-ㄴ/는다고 하다: estilo indirecto ("dijo que...").'
    ],
    examples: [
      { korean: '김치를 먹어 본 적이 있어요.', romanization: 'Gimchireul meogeo bon jeogi isseoyo.', spanish: 'He probado el kimchi alguna vez.' },
      { korean: '음악을 들으면서 공부해요.', romanization: 'Eumageul deureumyeonseo gongbuhaeyo.', spanish: 'Estudio mientras escucho música.' }
    ]
  }
];

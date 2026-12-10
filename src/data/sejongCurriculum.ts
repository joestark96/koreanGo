import { Unit } from '../types';

export const sejongCurriculum: Unit[] = [
  {
    id: 0,
    sejongBook: 'Hangul',
    title: 'Unidad 0: Fundamentos de Hangul',
    subtitle: '한글 기초',
    description: 'Domina el alfabeto coreano: vocales, consonantes, letras dobles y batchim.',
    themeColor: 'green',
    nodes: [
      {
        id: 'u0-l1',
        unitId: 0,
        lessonNumber: 0,
        title: 'Vocales Básicas',
        koreanTitle: '기본 모음',
        description: 'Aprende ㅏ, ㅓ, ㅗ, ㅜ, ㅡ, ㅣ, ㅑ, ㅕ, ㅛ, ㅠ.',
        icon: '🌱',
        color: 'green',
        totalSteps: 4,
        unlocked: true,
        completedSteps: 0,
        stars: 0,
        exercises: [
          {
            id: 'u0-l1-e1',
            type: 'multiple-choice',
            prompt: '¿Qué vocal corresponde al sonido "a"?',
            koreanVoiceText: '아',
            options: [
              { id: 'a', text: 'ㅏ', romanization: 'a', isCorrect: true },
              { id: 'b', text: 'ㅓ', romanization: 'eo' },
              { id: 'c', text: 'ㅗ', romanization: 'o' },
              { id: 'd', text: 'ㅜ', romanization: 'u' }
            ],
            correctAnswerId: 'a',
            explanation: 'ㅏ (아) tiene el trazo vertical con la línea hacia la derecha y suena como "a".'
          },
          {
            id: 'u0-l1-e2',
            type: 'listening',
            prompt: 'Escucha y selecciona la vocal correcta',
            koreanVoiceText: '오',
            options: [
              { id: 'a', text: 'ㅜ (u)' },
              { id: 'b', text: 'ㅗ (o)', isCorrect: true },
              { id: 'c', text: 'ㅡ (eu)' },
              { id: 'd', text: 'ㅣ (i)' }
            ],
            correctAnswerId: 'b',
            explanation: 'ㅗ (오) apunta hacia arriba sobre la línea horizontal y suena como "o".'
          },
          {
            id: 'u0-l1-e3',
            type: 'match-pairs',
            prompt: 'Une cada vocal Hangul con su romanización',
            pairs: [
              { id: 'p1', left: 'ㅏ', right: 'a' },
              { id: 'p2', left: 'ㅓ', right: 'eo' },
              { id: 'p3', left: 'ㅗ', right: 'o' },
              { id: 'p4', left: 'ㅜ', right: 'u' },
              { id: 'p5', left: 'ㅣ', right: 'i' }
            ],
            explanation: 'Las vocales básicas se construyen con trazos inspirados en el cielo, la tierra y el ser humano.'
          },
          {
            id: 'u0-l1-e4',
            type: 'multiple-choice',
            prompt: '¿Cómo se lee la palabra 우유?',
            koreanVoiceText: '우유',
            options: [
              { id: 'a', text: 'uyu (leche)', isCorrect: true },
              { id: 'b', text: 'oyo' },
              { id: 'c', text: 'aya' },
              { id: 'd', text: 'eui' }
            ],
            correctAnswerId: 'a',
            explanation: '우 (u) + 유 (yu) = 우유 (uyu), que significa "leche".'
          }
        ]
      },
      {
        id: 'u0-l2',
        unitId: 0,
        lessonNumber: 0,
        title: 'Consonantes Básicas',
        koreanTitle: '기본 자음',
        description: 'ㄱ, ㄴ, ㄷ, ㄹ, ㅁ, ㅂ, ㅅ, ㅇ, ㅈ, ㅊ, ㅋ, ㅌ, ㅍ, ㅎ.',
        icon: '🔤',
        color: 'green',
        totalSteps: 4,
        unlocked: false,
        completedSteps: 0,
        stars: 0,
        exercises: [
          {
            id: 'u0-l2-e1',
            type: 'multiple-choice',
            prompt: '¿Qué consonante es muda al inicio de una sílaba?',
            options: [
              { id: 'a', text: 'ㅇ', romanization: '- / ng', isCorrect: true },
              { id: 'b', text: 'ㅁ', romanization: 'm' },
              { id: 'c', text: 'ㄴ', romanization: 'n' },
              { id: 'd', text: 'ㄱ', romanization: 'g/k' }
            ],
            correctAnswerId: 'a',
            explanation: 'ㅇ (Ieung) no tiene sonido al principio de la sílaba (아 = a), pero al final suena como "ng".'
          },
          {
            id: 'u0-l2-e2',
            type: 'listening',
            prompt: 'Escucha la sílaba y elige la correcta',
            koreanVoiceText: '가',
            options: [
              { id: 'a', text: '나 (na)' },
              { id: 'b', text: '가 (ga)', isCorrect: true },
              { id: 'c', text: '다 (da)' },
              { id: 'd', text: '마 (ma)' }
            ],
            correctAnswerId: 'b',
            explanation: 'ㄱ + ㅏ forma la sílaba 가 (ga).'
          },
          {
            id: 'u0-l2-e3',
            type: 'match-pairs',
            prompt: 'Empareja cada consonante con su sonido inicial',
            pairs: [
              { id: 'p1', left: 'ㄴ', right: 'n' },
              { id: 'p2', left: 'ㅁ', right: 'm' },
              { id: 'p3', left: 'ㅅ', right: 's' },
              { id: 'p4', left: 'ㅎ', right: 'h' },
              { id: 'p5', left: 'ㅈ', right: 'j' }
            ],
            explanation: 'Memorizar la forma de cada consonante ayuda a recordar la posición de la lengua o labios.'
          },
          {
            id: 'u0-l2-e4',
            type: 'multiple-choice',
            prompt: '¿Qué significa 나무 (na-mu)?',
            koreanVoiceText: '나무',
            options: [
              { id: 'a', text: 'Árbol', isCorrect: true },
              { id: 'b', text: 'Agua' },
              { id: 'c', text: 'Casa' },
              { id: 'd', text: 'Libro' }
            ],
            correctAnswerId: 'a',
            explanation: '나 (na) + 무 (mu) = 나무 (namu), "árbol".'
          }
        ]
      },
      {
        id: 'u0-l3',
        unitId: 0,
        lessonNumber: 0,
        title: 'Dobles y Vocales Compuestas',
        koreanTitle: '쌍자음과 이중모음',
        description: 'Consonantes tensas (ㄲ, ㄸ, ㅃ, ㅆ, ㅉ) y diptongos (ㅘ, ㅝ, ㅢ).',
        icon: '✨',
        color: 'green',
        totalSteps: 3,
        unlocked: false,
        completedSteps: 0,
        stars: 0,
        exercises: [
          {
            id: 'u0-l3-e1',
            type: 'multiple-choice',
            prompt: '¿Cuál de estas es una consonante doble (tensa)?',
            koreanVoiceText: '까',
            options: [
              { id: 'a', text: 'ㄲ (kk)', isCorrect: true },
              { id: 'b', text: 'ㅋ (k aspirada)' },
              { id: 'c', text: 'ㄱ (g/k)' },
              { id: 'd', text: 'ㅎ (h)' }
            ],
            correctAnswerId: 'a',
            explanation: 'ㄲ se pronuncia con tensión en la garganta y sin soltar aire, diferente de ㅋ.'
          },
          {
            id: 'u0-l3-e2',
            type: 'match-pairs',
            prompt: 'Une las vocales compuestas con su sonido',
            pairs: [
              { id: 'p1', left: '와', right: 'wa' },
              { id: 'p2', left: '워', right: 'wo' },
              { id: 'p3', left: '위', right: 'wi' },
              { id: 'p4', left: '의', right: 'ui' },
              { id: 'p5', left: '에', right: 'e' }
            ],
            explanation: 'Las vocales compuestas combinan dos vocales básicas (ej. ㅗ + ㅏ = ㅘ).'
          },
          {
            id: 'u0-l3-e3',
            type: 'multiple-choice',
            prompt: '¿Qué significa 빵 (ppang)?',
            koreanVoiceText: '빵',
            options: [
              { id: 'a', text: 'Pan', isCorrect: true },
              { id: 'b', text: 'Leche' },
              { id: 'c', text: 'Café' },
              { id: 'd', text: 'Arroz' }
            ],
            correctAnswerId: 'a',
            explanation: '빵 (ppang) usa la consonante doble ㅃ y significa "pan".'
          }
        ]
      },
      {
        id: 'u0-l4',
        unitId: 0,
        lessonNumber: 0,
        title: 'Batchim y Enlace',
        koreanTitle: '받침과 연음',
        description: 'Consonantes finales (받침) y cómo enlazan con la siguiente sílaba.',
        icon: '🧱',
        color: 'green',
        totalSteps: 3,
        unlocked: false,
        completedSteps: 0,
        stars: 0,
        exercises: [
          {
            id: 'u0-l4-e1',
            type: 'multiple-choice',
            prompt: 'En 한국 (han-guk, Corea), ¿qué función cumple ㄱ en 국?',
            koreanVoiceText: '한국',
            options: [
              { id: 'a', text: 'Consonante final (Batchim)', isCorrect: true },
              { id: 'b', text: 'Vocal compuesta' },
              { id: 'c', text: 'Consonante muda' },
              { id: 'd', text: 'Diptongo' }
            ],
            correctAnswerId: 'a',
            explanation: 'La consonante abajo en un bloque silábico se llama 받침 (batchim).'
          },
          {
            id: 'u0-l4-e2',
            type: 'match-pairs',
            prompt: 'Une estas palabras con batchim con su significado',
            pairs: [
              { id: 'p1', left: '한국', leftSub: 'hanguk', right: 'Corea' },
              { id: 'p2', left: '밥', leftSub: 'bap', right: 'Arroz / Comida' },
              { id: 'p3', left: '물', leftSub: 'mul', right: 'Agua' },
              { id: 'p4', left: '집', leftSub: 'jip', right: 'Casa' }
            ],
            explanation: 'Todas estas palabras terminan en consonante final (batchim).'
          },
          {
            id: 'u0-l4-e3',
            type: 'listening',
            prompt: 'Escucha y selecciona la palabra correcta',
            koreanVoiceText: '사랑',
            options: [
              { id: 'a', text: '사람 (persona)' },
              { id: 'b', text: '사랑 (amor)', isCorrect: true },
              { id: 'c', text: '사과 (manzana)' },
              { id: 'd', text: '가방 (mochila)' }
            ],
            correctAnswerId: 'b',
            explanation: '사랑 (sarang) termina con ㅇ en batchim, produciendo el sonido "ng".'
          }
        ]
      }
    ]
  },
  {
    id: 1,
    sejongBook: 'Sejong 1',
    title: 'Unidad 1: Saludos, Identidad y Objetos',
    subtitle: '인사와 자기소개',
    description: 'Saluda, preséntate, habla de nacionalidades y señala objetos.',
    themeColor: 'blue',
    nodes: [
      {
        id: 'u1-l1',
        unitId: 1,
        lessonNumber: 1,
        title: 'Saludos y Cortesía',
        koreanTitle: '인사',
        description: 'Hola, gracias, perdón y despedidas (안녕히 가세요/계세요).',
        icon: '👋',
        color: 'blue',
        totalSteps: 4,
        unlocked: false,
        completedSteps: 0,
        stars: 0,
        exercises: [
          {
            id: 'u1-l1-e1',
            type: 'multiple-choice',
            prompt: '¿Cómo se dice "Hola" de forma educada?',
            koreanVoiceText: '안녕하세요',
            options: [
              { id: 'a', text: '안녕하세요', romanization: 'Annyeonghaseyo', isCorrect: true },
              { id: 'b', text: '감사합니다', romanization: 'Gamsahamnida' },
              { id: 'c', text: '죄송합니다', romanization: 'Joesonghamnida' },
              { id: 'd', text: '네', romanization: 'Ne' }
            ],
            correctAnswerId: 'a',
            explanation: '안녕하세요 es el saludo estándar educado en cualquier momento del día.'
          },
          {
            id: 'u1-l1-e2',
            type: 'match-pairs',
            prompt: 'Empareja las expresiones de cortesía',
            pairs: [
              { id: 'p1', left: '안녕하세요', leftSub: 'Annyeonghaseyo', right: 'Hola' },
              { id: 'p2', left: '감사합니다', leftSub: 'Gamsahamnida', right: 'Muchas gracias' },
              { id: 'p3', left: '죄송합니다', leftSub: 'Joesonghamnida', right: 'Lo siento' },
              { id: 'p4', left: '안녕히 가세요', leftSub: 'Annyeonghi gaseyo', right: 'Adiós (a quien se va)' }
            ],
            explanation: 'En coreano hay dos despedidas: 가세요 (a quien se va) y 계세요 (a quien se queda).'
          },
          {
            id: 'u1-l1-e3',
            type: 'listening',
            prompt: 'Escucha el audio y elige la traducción',
            koreanVoiceText: '감사합니다',
            options: [
              { id: 'a', text: 'Hola' },
              { id: 'b', text: 'Adiós' },
              { id: 'c', text: 'Muchas gracias', isCorrect: true },
              { id: 'd', text: 'Mucho gusto' }
            ],
            correctAnswerId: 'c',
            explanation: '감사합니다 (Gamsahamnida) significa "Muchas gracias" en registro formal.'
          },
          {
            id: 'u1-l1-e4',
            type: 'dialogue-reading',
            prompt: 'Lee y escucha este diálogo de bienvenida',
            dialogueTitle: 'Primer encuentro',
            dialogueContext: 'Minji y Carlos se saludan en clase de coreano.',
            dialogueLines: [
              { speaker: '민지', korean: '안녕하세요! 만나서 반갑습니다.', romanization: 'Annyeonghaseyo! Mannaseo bangapseumnida.', spanish: '¡Hola! Mucho gusto en conocerte.', audioText: '안녕하세요! 만나서 반갑습니다.' },
              { speaker: '카를로스', korean: '안녕하세요. 반갑습니다!', romanization: 'Annyeonghaseyo. Bangapseumnida!', spanish: 'Hola. ¡Mucho gusto!', audioText: '안녕하세요. 반갑습니다!' }
            ],
            explanation: '만나서 반갑습니다 significa literalmente "Me alegra conocerte".'
          }
        ]
      },
      {
        id: 'u1-l2',
        unitId: 1,
        lessonNumber: 2,
        title: 'Soy... (이에요 / 예요)',
        koreanTitle: '자기소개',
        description: 'Usa 저는 + nombre + 이에요/예요 y profesiones.',
        icon: '🪪',
        color: 'blue',
        totalSteps: 4,
        unlocked: false,
        completedSteps: 0,
        stars: 0,
        exercises: [
          {
            id: 'u1-l2-e1',
            type: 'multiple-choice',
            prompt: '¿Qué terminación va después de 학생 (haksaeng, estudiante)?',
            options: [
              { id: 'a', text: '이에요 (tras consonante)', isCorrect: true },
              { id: 'b', text: '예요 (tras vocal)' },
              { id: 'c', text: '가' },
              { id: 'd', text: '를' }
            ],
            correctAnswerId: 'a',
            explanation: '학생 termina en batchim ㅇ, por eso se usa 이에요: 학생이에요.'
          },
          {
            id: 'u1-l2-e2',
            type: 'word-order',
            prompt: 'Ordena la oración: "Yo soy estudiante."',
            wordBank: ['학생이에요', '저는', '선생님', '아니요'],
            correctSentence: ['저는', '학생이에요'],
            explanation: 'El orden coreano es Sujeto (저는) + Sustantivo+verbo ser (학생이에요).'
          },
          {
            id: 'u1-l2-e3',
            type: 'match-pairs',
            prompt: 'Une profesiones y nacionalidades',
            pairs: [
              { id: 'p1', left: '학생', leftSub: 'haksaeng', right: 'Estudiante' },
              { id: 'p2', left: '선생님', leftSub: 'seonsaengnim', right: 'Profesor/a' },
              { id: 'p3', left: '회사원', leftSub: 'hoesawon', right: 'Oficinista' },
              { id: 'p4', left: '의사', leftSub: 'uisa', right: 'Médico/a' }
            ],
            explanation: 'Todas estas profesiones se combinan con 이에요 o 예요.'
          },
          {
            id: 'u1-l2-e4',
            type: 'word-order',
            prompt: 'Construye: "Yo soy mexicano/a" (멕시코 사람)',
            wordBank: ['사람이에요', '저는', '멕시코', '친구'],
            correctSentence: ['저는', '멕시코', '사람이에요'],
            explanation: 'País + 사람이에요 indica nacionalidad.'
          }
        ]
      },
      {
        id: 'u1-l3',
        unitId: 1,
        lessonNumber: 3,
        title: 'Objetos y Posesión (있어요/없어요)',
        koreanTitle: '사물과 소유',
        description: 'Demostrativos (이것/그것/저것) y tener/haber (있어요/없어요).',
        icon: '🎒',
        color: 'blue',
        totalSteps: 4,
        unlocked: false,
        completedSteps: 0,
        stars: 0,
        exercises: [
          {
            id: 'u1-l3-e1',
            type: 'multiple-choice',
            prompt: '¿Qué significa "이것은 책이에요"?',
            koreanVoiceText: '이것은 책이에요',
            options: [
              { id: 'a', text: 'Esto es un libro.', isCorrect: true },
              { id: 'b', text: 'Aquello es una mochila.' },
              { id: 'c', text: 'Eso es café.' },
              { id: 'd', text: 'No tengo libro.' }
            ],
            correctAnswerId: 'a',
            explanation: '이것 (esto) + 은 + 책 (libro) + 이에요 (es).'
          },
          {
            id: 'u1-l3-e2',
            type: 'match-pairs',
            prompt: 'Empareja objetos cotidianos',
            pairs: [
              { id: 'p1', left: '책', leftSub: 'chaek', right: 'Libro' },
              { id: 'p2', left: '가방', leftSub: 'gabang', right: 'Mochila' },
              { id: 'p3', left: '핸드폰', leftSub: 'haendeupon', right: 'Celular' },
              { id: 'p4', left: '열쇠', leftSub: 'yeolsoe', right: 'Llave' }
            ],
            explanation: 'Vocabulario clave para describir pertenencias.'
          },
          {
            id: 'u1-l3-e3',
            type: 'word-order',
            prompt: 'Ordena: "Tengo tiempo." (시간이 있어요)',
            wordBank: ['있어요', '시간이', '없어요', '책'],
            correctSentence: ['시간이', '있어요'],
            explanation: '있어요 significa "hay" o "tengo", y va con la partícula 이/가.'
          },
          {
            id: 'u1-l3-e4',
            type: 'multiple-choice',
            prompt: '¿Cómo dices "No tengo dinero" (돈)?',
            koreanVoiceText: '돈이 없어요',
            options: [
              { id: 'a', text: '돈이 없어요', romanization: 'Doni eopseoyo', isCorrect: true },
              { id: 'b', text: '돈이 있어요', romanization: 'Doni isseoyo' },
              { id: 'c', text: '돈이에요', romanization: 'Donieyo' },
              { id: 'd', text: '돈을 가요', romanization: 'Doneul gayo' }
            ],
            correctAnswerId: 'a',
            explanation: '없어요 es lo opuesto a 있어요: "no hay / no tengo".'
          }
        ]
      }
    ]
  },
  {
    id: 2,
    sejongBook: 'Sejong 1',
    title: 'Unidad 2: Vida Diaria, Lugares y Tiempo',
    subtitle: '일상생활과 시간',
    description: 'Verbos en presente (-아요/어요), partículas de lugar, números y hora.',
    themeColor: 'orange',
    nodes: [
      {
        id: 'u2-l1',
        unitId: 2,
        lessonNumber: 4,
        title: 'Verbos en Presente (-아요/어요)',
        koreanTitle: '현재 시제',
        description: 'Conjuga 가요, 먹어요, 마셔요, 공부해요, 봐요, 자요.',
        icon: '⚡',
        color: 'orange',
        totalSteps: 4,
        unlocked: false,
        completedSteps: 0,
        stars: 0,
        exercises: [
          {
            id: 'u2-l1-e1',
            type: 'multiple-choice',
            prompt: '¿Cómo se conjuga 가다 (ir) en presente educado?',
            koreanVoiceText: '가요',
            options: [
              { id: 'a', text: '가요', romanization: 'gayo', isCorrect: true },
              { id: 'b', text: '가어요' },
              { id: 'c', text: '가해요' },
              { id: 'd', text: '갔어요' }
            ],
            correctAnswerId: 'a',
            explanation: 'La raíz 가 tiene ㅏ, por eso toma -아요 y se contrae a 가요.'
          },
          {
            id: 'u2-l1-e2',
            type: 'word-order',
            prompt: 'Ordena: "Tomo café." (커피를 마셔요)',
            wordBank: ['마셔요', '커피를', '학교에', '가요'],
            correctSentence: ['커피를', '마셔요'],
            explanation: 'La partícula 를 marca el objeto directo (커피).'
          },
          {
            id: 'u2-l1-e3',
            type: 'match-pairs',
            prompt: 'Empareja cada verbo con su significado',
            pairs: [
              { id: 'p1', left: '가요', leftSub: 'gayo', right: 'Ir' },
              { id: 'p2', left: '먹어요', leftSub: 'meogeoyo', right: 'Comer' },
              { id: 'p3', left: '봐요', leftSub: 'bwayo', right: 'Ver / Mirar' },
              { id: 'p4', left: '공부해요', leftSub: 'gongbuhaeyo', right: 'Estudiar' },
              { id: 'p5', left: '자요', leftSub: 'jayo', right: 'Dormir' }
            ],
            explanation: 'Verbos terminados en 하다 cambian a 해요; 보다 (ㅗ) cambia a 봐요.'
          },
          {
            id: 'u2-l1-e4',
            type: 'listening',
            prompt: 'Escucha la frase y elige el significado',
            koreanVoiceText: '한국어를 공부해요',
            options: [
              { id: 'a', text: 'Estudio coreano.', isCorrect: true },
              { id: 'b', text: 'Voy a Corea.' },
              { id: 'c', text: 'Como comida coreana.' },
              { id: 'd', text: 'Soy estudiante coreano.' }
            ],
            correctAnswerId: 'a',
            explanation: '한국어 (idioma coreano) + 를 + 공부해요 (estudio).'
          }
        ]
      },
      {
        id: 'u2-l2',
        unitId: 2,
        lessonNumber: 5,
        title: 'Lugares y Ubicación (에 / 에서)',
        koreanTitle: '장소와 위치',
        description: 'Destino (에), lugar de acción (에서) y posiciones (앞, 뒤, 위, 아래).',
        icon: '📍',
        color: 'orange',
        totalSteps: 4,
        unlocked: false,
        completedSteps: 0,
        stars: 0,
        exercises: [
          {
            id: 'u2-l2-e1',
            type: 'multiple-choice',
            prompt: 'Completa: 도서관___ 공부해요 (Estudio en la biblioteca).',
            options: [
              { id: 'a', text: '에서', isCorrect: true },
              { id: 'b', text: '에' },
              { id: 'c', text: '를' },
              { id: 'd', text: '은' }
            ],
            correctAnswerId: 'a',
            explanation: '에서 indica el lugar donde ocurre una acción.'
          },
          {
            id: 'u2-l2-e2',
            type: 'match-pairs',
            prompt: 'Empareja las palabras de ubicación',
            pairs: [
              { id: 'p1', left: '위', leftSub: 'wi', right: 'Arriba / Encima' },
              { id: 'p2', left: '아래 / 밑', leftSub: 'arae / mit', right: 'Abajo / Debajo' },
              { id: 'p3', left: '앞', leftSub: 'ap', right: 'Delante' },
              { id: 'p4', left: '뒤', leftSub: 'dwi', right: 'Detrás' }
            ],
            explanation: 'Se usan como: 책상 위에 (encima del escritorio).'
          },
          {
            id: 'u2-l2-e3',
            type: 'word-order',
            prompt: 'Ordena: "Voy a la escuela."',
            wordBank: ['가요', '학교에', '집에서', '먹어요'],
            correctSentence: ['학교에', '가요'],
            explanation: 'Con verbos de movimiento (가요, 와요) se usa 에 para el destino.'
          },
          {
            id: 'u2-l2-e4',
            type: 'dialogue-reading',
            prompt: 'Lee este diálogo sobre lugares',
            dialogueTitle: '¿A dónde vas?',
            dialogueContext: 'Dos amigos hablan frente a la estación.',
            dialogueLines: [
              { speaker: '수진', korean: '어디에 가요?', romanization: 'Eodie gayo?', spanish: '¿A dónde vas?', audioText: '어디에 가요?' },
              { speaker: '지훈', korean: '카페에 가요. 거기에서 한국어를 공부해요.', romanization: 'Kapee gayo. Geogieseo hangugeoreul gongbuhaeyo.', spanish: 'Voy a la cafetería. Ahí estudio coreano.', audioText: '카페에 가요. 거기에서 한국어를 공부해요.' }
            ],
            explanation: '카페에 (destino con 가요) y 거기에서 (acción con 공부해요).'
          }
        ]
      },
      {
        id: 'u2-l3',
        unitId: 2,
        lessonNumber: 6,
        title: 'Números Coreanos y Sino-Coreanos',
        koreanTitle: '숫자',
        description: 'Domina ambos sistemas numéricos del 1 al 100.',
        icon: '🔢',
        color: 'orange',
        totalSteps: 3,
        unlocked: false,
        completedSteps: 0,
        stars: 0,
        exercises: [
          {
            id: 'u2-l3-e1',
            type: 'match-pairs',
            prompt: 'Números sino-coreanos (dinero, fechas, minutos)',
            pairs: [
              { id: 'p1', left: '일', leftSub: 'il', right: '1' },
              { id: 'p2', left: '이', leftSub: 'i', right: '2' },
              { id: 'p3', left: '삼', leftSub: 'sam', right: '3' },
              { id: 'p4', left: '오', leftSub: 'o', right: '5' },
              { id: 'p5', left: '십', leftSub: 'sip', right: '10' }
            ],
            explanation: 'Los números sino-coreanos se usan para precios, fechas, minutos y teléfonos.'
          },
          {
            id: 'u2-l3-e2',
            type: 'match-pairs',
            prompt: 'Números nativos (horas, edad, contadores)',
            pairs: [
              { id: 'p1', left: '하나 (한)', leftSub: 'hana', right: '1' },
              { id: 'p2', left: '둘 (두)', leftSub: 'dul', right: '2' },
              { id: 'p3', left: '셋 (세)', leftSub: 'set', right: '3' },
              { id: 'p4', left: '다섯', leftSub: 'daseot', right: '5' },
              { id: 'p5', left: '열', leftSub: 'yeol', right: '10' }
            ],
            explanation: '하나, 둘, 셋, 넷 se acortan a 한, 두, 세, 네 antes de un contador.'
          },
          {
            id: 'u2-l3-e3',
            type: 'multiple-choice',
            prompt: '¿Qué número es 이십오 (i-sip-o)?',
            koreanVoiceText: '이십오',
            options: [
              { id: 'a', text: '25', isCorrect: true },
              { id: 'b', text: '52' },
              { id: 'c', text: '15' },
              { id: 'd', text: '35' }
            ],
            correctAnswerId: 'a',
            explanation: '이 (2) + 십 (10) + 오 (5) = 25.'
          }
        ]
      },
      {
        id: 'u2-l4',
        unitId: 2,
        lessonNumber: 6,
        title: 'Días y Hora',
        koreanTitle: '요일과 시간',
        description: 'Días de la semana (월요일~일요일) y cómo decir la hora.',
        icon: '🕒',
        color: 'orange',
        totalSteps: 3,
        unlocked: false,
        completedSteps: 0,
        stars: 0,
        exercises: [
          {
            id: 'u2-l4-e1',
            type: 'multiple-choice',
            prompt: '¿Qué hora es "세 시 십 분"?',
            koreanVoiceText: '세 시 십 분',
            options: [
              { id: 'a', text: '3:10', isCorrect: true },
              { id: 'b', text: '10:03' },
              { id: 'c', text: '2:15' },
              { id: 'd', text: '3:30' }
            ],
            correctAnswerId: 'a',
            explanation: '세 시 (3 horas, nativo) + 십 분 (10 minutos, sino-coreano) = 3:10.'
          },
          {
            id: 'u2-l4-e2',
            type: 'match-pairs',
            prompt: 'Empareja los días de la semana',
            pairs: [
              { id: 'p1', left: '월요일', leftSub: 'woryoil', right: 'Lunes' },
              { id: 'p2', left: '수요일', leftSub: 'suyoil', right: 'Miércoles' },
              { id: 'p3', left: '금요일', leftSub: 'geumyoil', right: 'Viernes' },
              { id: 'p4', left: '일요일', leftSub: 'iryoil', right: 'Domingo' }
            ],
            explanation: 'Todos los días terminan en 요일 (yoil).'
          },
          {
            id: 'u2-l4-e3',
            type: 'multiple-choice',
            prompt: '¿Cómo se dice "a las 9 en punto" (아홉 시)?',
            koreanVoiceText: '아홉 시에',
            options: [
              { id: 'a', text: '아홉 시에', isCorrect: true },
              { id: 'b', text: '아홉 분에' },
              { id: 'c', text: '구 시에서' },
              { id: 'd', text: '아홉 개에' }
            ],
            correctAnswerId: 'a',
            explanation: 'Las horas específicas usan la partícula 에 (아홉 시에 = a las 9).'
          }
        ]
      }
    ]
  },
  {
    id: 3,
    sejongBook: 'Sejong 2',
    title: 'Unidad 3: Familia, Comida y Gustos',
    subtitle: '가족과 음식',
    description: 'Habla de tu familia, pide comida coreana y expresa preferencias.',
    themeColor: 'purple',
    nodes: [
      {
        id: 'u3-l1',
        unitId: 3,
        lessonNumber: 7,
        title: 'Familia y Respeto',
        koreanTitle: '가족',
        description: '어머니, 아버지, 동생, 형/오빠/누나/언니.',
        icon: '👨‍👩‍👧‍👦',
        color: 'purple',
        totalSteps: 3,
        unlocked: false,
        completedSteps: 0,
        stars: 0,
        exercises: [
          {
            id: 'u3-l1-e1',
            type: 'match-pairs',
            prompt: 'Empareja los miembros de la familia',
            pairs: [
              { id: 'p1', left: '어머니', leftSub: 'eomeoni', right: 'Madre' },
              { id: 'p2', left: '아버지', leftSub: 'abeoji', right: 'Padre' },
              { id: 'p3', left: '동생', leftSub: 'dongsaeng', right: 'Hermano/a menor' },
              { id: 'p4', left: '할머니', leftSub: 'halmeoni', right: 'Abuela' }
            ],
            explanation: 'En coreano los términos para hermano/a mayor cambian según el género del hablante.'
          },
          {
            id: 'u3-l1-e2',
            type: 'multiple-choice',
            prompt: '¿Cómo llama un hombre a su hermana mayor?',
            options: [
              { id: 'a', text: '누나 (nuna)', isCorrect: true },
              { id: 'b', text: '언니 (eonni)' },
              { id: 'c', text: '오빠 (oppa)' },
              { id: 'd', text: '동생 (dongsaeng)' }
            ],
            correctAnswerId: 'a',
            explanation: 'Un hombre dice 누나 a su hermana mayor y 형 a su hermano mayor.'
          },
          {
            id: 'u3-l1-e3',
            type: 'listening',
            prompt: 'Escucha y elige el significado',
            koreanVoiceText: '가족이 네 명이에요',
            options: [
              { id: 'a', text: 'Mi familia es de 4 personas.', isCorrect: true },
              { id: 'b', text: 'Tengo 4 amigos.' },
              { id: 'c', text: 'Vivo en Seúl.' },
              { id: 'd', text: 'Tengo 2 hermanos.' }
            ],
            correctAnswerId: 'a',
            explanation: '명 es el contador para personas: 네 명 (4 personas).'
          }
        ]
      },
      {
        id: 'u3-l2',
        unitId: 3,
        lessonNumber: 8,
        title: 'Comida y Restaurante',
        koreanTitle: '음식과 식당',
        description: 'Pide 김치, 비빔밥, 물 y describe sabores (맛있어요, 매워요).',
        icon: '🍲',
        color: 'purple',
        totalSteps: 4,
        unlocked: false,
        completedSteps: 0,
        stars: 0,
        exercises: [
          {
            id: 'u3-l2-e1',
            type: 'match-pairs',
            prompt: 'Empareja estos platillos y sabores',
            pairs: [
              { id: 'p1', left: '비빔밥', leftSub: 'bibimbap', right: 'Arroz mezclado con vegetales' },
              { id: 'p2', left: '불고기', leftSub: 'bulgogi', right: 'Carne marinada a la parrilla' },
              { id: 'p3', left: '맛있어요', leftSub: 'masisseoyo', right: 'Está delicioso' },
              { id: 'p4', left: '매워요', leftSub: 'maewoyo', right: 'Está picante' }
            ],
            explanation: '맵다 (picante) es un verbo irregular en ㅂ: 맵다 → 매워요.'
          },
          {
            id: 'u3-l2-e2',
            type: 'word-order',
            prompt: 'Ordena: "Deme agua, por favor." (물 주세요)',
            wordBank: ['주세요', '물', '비빔밥', '먹어요'],
            correctSentence: ['물', '주세요'],
            explanation: 'Sustantivo + 주세요 es la forma más natural de pedir algo.'
          },
          {
            id: 'u3-l2-e3',
            type: 'multiple-choice',
            prompt: '¿Qué significa "잘 먹겠습니다"?',
            koreanVoiceText: '잘 먹겠습니다',
            options: [
              { id: 'a', text: '¡Buen provecho! (antes de comer)', isCorrect: true },
              { id: 'b', text: 'La cuenta, por favor.' },
              { id: 'c', text: 'No tengo hambre.' },
              { id: 'd', text: 'Está muy salado.' }
            ],
            correctAnswerId: 'a',
            explanation: 'En Corea se dice 잘 먹겠습니다 antes de comer y 잘 먹었습니다 al terminar.'
          },
          {
            id: 'u3-l2-e4',
            type: 'dialogue-reading',
            prompt: 'Lee este diálogo en un restaurante coreano',
            dialogueTitle: 'Pidendo comida',
            dialogueContext: 'Carlos ordena su almuerzo en Seúl.',
            dialogueLines: [
              { speaker: '직원', korean: '어서 오세요! 뭐 드릴까요?', romanization: 'Eoseo oseyo! Mwo deurilkkayo?', spanish: '¡Bienvenido! ¿Qué le puedo ofrecer?', audioText: '어서 오세요! 뭐 드릴까요?' },
              { speaker: '카를로스', korean: '비빔밥 하나하고 물 주세요.', romanization: 'Bibimbap hanahago mul juseyo.', spanish: 'Deme un bibimbap y agua, por favor.', audioText: '비빔밥 하나하고 물 주세요.' }
            ],
            explanation: '하고 une sustantivos como "y" en conversación.'
          }
        ]
      },
      {
        id: 'u3-l3',
        unitId: 3,
        lessonNumber: 9,
        title: 'Gustos y Habilidades',
        koreanTitle: '취미와 선호',
        description: 'Expresa qué te gusta (좋아해요) y qué haces bien (잘해요).',
        icon: '🎵',
        color: 'purple',
        totalSteps: 3,
        unlocked: false,
        completedSteps: 0,
        stars: 0,
        exercises: [
          {
            id: 'u3-l3-e1',
            type: 'word-order',
            prompt: 'Ordena: "Me gusta la música coreana." (한국 음악을 좋아해요)',
            wordBank: ['좋아해요', '한국', '음악을', '싫어해요'],
            correctSentence: ['한국', '음악을', '좋아해요'],
            explanation: '좋아해요 siempre lleva el objeto con 을/를.'
          },
          {
            id: 'u3-l3-e2',
            type: 'multiple-choice',
            prompt: '¿Qué significa "요리를 잘해요"?',
            koreanVoiceText: '요리를 잘해요',
            options: [
              { id: 'a', text: 'Cocino bien.', isCorrect: true },
              { id: 'b', text: 'No sé cocinar.' },
              { id: 'c', text: 'Odio cocinar.' },
              { id: 'd', text: 'Comí mucho.' }
            ],
            correctAnswerId: 'a',
            explanation: '잘 (bien) + verbo indica habilidad; 못 indica incapacidad.'
          },
          {
            id: 'u3-l3-e3',
            type: 'match-pairs',
            prompt: 'Empareja pasatiempos comunes',
            pairs: [
              { id: 'p1', left: '영화', leftSub: 'yeonghwa', right: 'Película' },
              { id: 'p2', left: '음악', leftSub: 'eumak', right: 'Música' },
              { id: 'p3', left: '운동', leftSub: 'undong', right: 'Ejercicio / Deporte' },
              { id: 'p4', left: '사진', leftSub: 'sajin', right: 'Fotografía' }
            ],
            explanation: 'Puedes combinarlos con 좋아해요 o 해요.'
          }
        ]
      }
    ]
  },
  {
    id: 4,
    sejongBook: 'Sejong 2',
    title: 'Unidad 4: Pasado, Clima y Compras',
    subtitle: '과거, 날씨, 쇼핑',
    description: 'Cuenta qué hiciste ayer, describe el clima y compra con contadores.',
    themeColor: 'blue',
    nodes: [
      {
        id: 'u4-l1',
        unitId: 4,
        lessonNumber: 10,
        title: 'Tiempo Pasado (-았어요/었어요)',
        koreanTitle: '과거 시제',
        description: '갔어요, 먹었어요, 봤어요, 했어요.',
        icon: '⏪',
        color: 'blue',
        totalSteps: 3,
        unlocked: false,
        completedSteps: 0,
        stars: 0,
        exercises: [
          {
            id: 'u4-l1-e1',
            type: 'multiple-choice',
            prompt: '¿Cómo se dice "Comí" (de 먹다)?',
            koreanVoiceText: '먹었어요',
            options: [
              { id: 'a', text: '먹었어요', romanization: 'meogeosseoyo', isCorrect: true },
              { id: 'b', text: '먹았어요' },
              { id: 'c', text: '먹해요' },
              { id: 'd', text: '먹어요' }
            ],
            correctAnswerId: 'a',
            explanation: '먹 tiene vocal ㅓ (oscura), así que toma -었어요 → 먹었어요.'
          },
          {
            id: 'u4-l1-e2',
            type: 'word-order',
            prompt: 'Ordena: "Ayer fui al cine (영화관)."',
            wordBank: ['갔어요', '어제', '영화관에', '내일'],
            correctSentence: ['어제', '영화관에', '갔어요'],
            explanation: '어제 (ayer) + 영화관에 (al cine) + 갔어요 (fui).'
          },
          {
            id: 'u4-l1-e3',
            type: 'listening',
            prompt: 'Escucha y elige lo que hizo la persona',
            koreanVoiceText: '친구를 만났어요',
            options: [
              { id: 'a', text: 'Me reuní con un amigo.', isCorrect: true },
              { id: 'b', text: 'Compré un libro.' },
              { id: 'c', text: 'Estudié en casa.' },
              { id: 'd', text: 'Tomé café.' }
            ],
            correctAnswerId: 'a',
            explanation: '만나다 en pasado es 만났어요.'
          }
        ]
      },
      {
        id: 'u4-l2',
        unitId: 4,
        lessonNumber: 11,
        title: 'Clima y Estaciones',
        koreanTitle: '날씨와 계절',
        description: '봄, 여름, 가을, 겨울, 덥다 (더워요), 춥다 (추워요), 비가 와요.',
        icon: '🌦️',
        color: 'blue',
        totalSteps: 3,
        unlocked: false,
        completedSteps: 0,
        stars: 0,
        exercises: [
          {
            id: 'u4-l2-e1',
            type: 'match-pairs',
            prompt: 'Empareja las estaciones del año',
            pairs: [
              { id: 'p1', left: '봄', leftSub: 'bom', right: 'Primavera' },
              { id: 'p2', left: '여름', leftSub: 'yeoreum', right: 'Verano' },
              { id: 'p3', left: '가을', leftSub: 'gaeul', right: 'Otoño' },
              { id: 'p4', left: '겨울', leftSub: 'gyeoul', right: 'Invierno' }
            ],
            explanation: 'Las 4 estaciones de Corea son muy marcadas.'
          },
          {
            id: 'u4-l2-e2',
            type: 'multiple-choice',
            prompt: '¿Cómo se conjuga 춥다 (hacer frío) en presente?',
            koreanVoiceText: '추워요',
            options: [
              { id: 'a', text: '추워요', isCorrect: true },
              { id: 'b', text: '춥어요' },
              { id: 'c', text: '춥아요' },
              { id: 'd', text: '추아요' }
            ],
            correctAnswerId: 'a',
            explanation: 'Los adjetivos irregulares en ㅂ cambian ㅂ por 우 + 어요 = 워요 (더워요, 추워요).'
          },
          {
            id: 'u4-l2-e3',
            type: 'multiple-choice',
            prompt: '¿Qué significa "오늘 비가 와요"?',
            koreanVoiceText: '오늘 비가 와요',
            options: [
              { id: 'a', text: 'Hoy llueve.', isCorrect: true },
              { id: 'b', text: 'Hoy nieva.' },
              { id: 'c', text: 'Hoy hace mucho calor.' },
              { id: 'd', text: 'Hoy está nublado.' }
            ],
            correctAnswerId: 'a',
            explanation: '비 (lluvia) + 가 와요 (viene) = "llueve". Con nieve es 눈이 와요.'
          }
        ]
      },
      {
        id: 'u4-l3',
        unitId: 4,
        lessonNumber: 12,
        title: 'Compras y Contadores',
        koreanTitle: '쇼핑과 단위',
        description: 'Pregunta precios (얼마예요?) y usa 개, 병, 잔, 권.',
        icon: '🛍️',
        color: 'blue',
        totalSteps: 3,
        unlocked: false,
        completedSteps: 0,
        stars: 0,
        exercises: [
          {
            id: 'u4-l3-e1',
            type: 'multiple-choice',
            prompt: '¿Cómo preguntas "¿Cuánto cuesta?" en una tienda?',
            koreanVoiceText: '얼마예요?',
            options: [
              { id: 'a', text: '얼마예요?', romanization: 'Eolmayeyo?', isCorrect: true },
              { id: 'b', text: '어디예요?' },
              { id: 'c', text: '뭐예요?' },
              { id: 'd', text: '누구예요?' }
            ],
            correctAnswerId: 'a',
            explanation: '얼마예요? es indispensable para preguntar precios.'
          },
          {
            id: 'u4-l3-e2',
            type: 'match-pairs',
            prompt: 'Empareja cada contador con lo que cuenta',
            pairs: [
              { id: 'p1', left: '개', leftSub: 'gae', right: 'Objetos / Frutas' },
              { id: 'p2', left: '명', leftSub: 'myeong', right: 'Personas' },
              { id: 'p3', left: '잔', leftSub: 'jan', right: 'Tazas / Vasos' },
              { id: 'p4', left: '권', leftSub: 'gwon', right: 'Libros' }
            ],
            explanation: 'Estos contadores siempre van acompañados de números nativos (한 개, 두 잔).'
          },
          {
            id: 'u4-l3-e3',
            type: 'word-order',
            prompt: 'Ordena: "Deme dos manzanas, por favor."',
            wordBank: ['주세요', '두 개', '사과', '있어요'],
            correctSentence: ['사과', '두 개', '주세요'],
            explanation: 'Objeto + cantidad (두 개) + 주세요.'
          }
        ]
      }
    ]
  },
  {
    id: 5,
    sejongBook: 'Sejong 2',
    title: 'Unidad 5: Planes, Transporte y Salud',
    subtitle: '계획, 교통, 건강',
    description: 'Habla del futuro, toma el metro/bus y explica síntomas médicos.',
    themeColor: 'orange',
    nodes: [
      {
        id: 'u5-l1',
        unitId: 5,
        lessonNumber: 13,
        title: 'Futuro y Deseos',
        koreanTitle: '미래와 희망',
        description: 'Planes con -(으)ㄹ 거예요 y deseos con -고 싶어요.',
        icon: '🗓️',
        color: 'orange',
        totalSteps: 3,
        unlocked: false,
        completedSteps: 0,
        stars: 0,
        exercises: [
          {
            id: 'u5-l1-e1',
            type: 'multiple-choice',
            prompt: '¿Qué expresa "주말에 여행할 거예요"?',
            koreanVoiceText: '주말에 여행할 거예요',
            options: [
              { id: 'a', text: 'El fin de semana voy a viajar.', isCorrect: true },
              { id: 'b', text: 'El fin de semana viajé.' },
              { id: 'c', text: 'No quiero viajar.' },
              { id: 'd', text: 'Siempre viajo los lunes.' }
            ],
            correctAnswerId: 'a',
            explanation: '-(으)ㄹ 거예요 expresa planes o intenciones futuras.'
          },
          {
            id: 'u5-l1-e2',
            type: 'word-order',
            prompt: 'Ordena: "Quiero ir a Corea." (한국에 가고 싶어요)',
            wordBank: ['싶어요', '한국에', '가고', '갔어요'],
            correctSentence: ['한국에', '가고', '싶어요'],
            explanation: 'Raíz del verbo + -고 싶어요 = "Quiero...".'
          },
          {
            id: 'u5-l1-e3',
            type: 'listening',
            prompt: 'Escucha y elige el significado',
            koreanVoiceText: '내일 친구를 만날 거예요',
            options: [
              { id: 'a', text: 'Mañana me reuniré con mi amigo.', isCorrect: true },
              { id: 'b', text: 'Ayer vi a mi amigo.' },
              { id: 'c', text: 'Mi amigo no viene.' },
              { id: 'd', text: 'Quiero un amigo.' }
            ],
            correctAnswerId: 'a',
            explanation: '내일 (mañana) + 만날 거예요 (me reuniré).'
          }
        ]
      },
      {
        id: 'u5-l2',
        unitId: 5,
        lessonNumber: 14,
        title: 'Transporte y Direcciones',
        koreanTitle: '교통과 길 찾기',
        description: '지하철, 버스, 택시, 타다, 내리다, 오른쪽/왼쪽.',
        icon: '🚇',
        color: 'orange',
        totalSteps: 3,
        unlocked: false,
        completedSteps: 0,
        stars: 0,
        exercises: [
          {
            id: 'u5-l2-e1',
            type: 'match-pairs',
            prompt: 'Empareja medios de transporte y direcciones',
            pairs: [
              { id: 'p1', left: '지하철', leftSub: 'jihacheol', right: 'Metro' },
              { id: 'p2', left: '버스', leftSub: 'beoseu', right: 'Autobús' },
              { id: 'p3', left: '오른쪽', leftSub: 'oreunjjok', right: 'Derecha' },
              { id: 'p4', left: '왼쪽', leftSub: 'oenjjok', right: 'Izquierda' }
            ],
            explanation: 'El transporte se usa con la partícula (으)로: 지하철로 가요 (voy en metro).'
          },
          {
            id: 'u5-l2-e2',
            type: 'multiple-choice',
            prompt: '¿Qué significa "버스를 타고 가요"?',
            koreanVoiceText: '버스를 타고 가요',
            options: [
              { id: 'a', text: 'Voy tomando el autobús.', isCorrect: true },
              { id: 'b', text: 'Me bajé del autobús.' },
              { id: 'c', text: 'Espero el metro.' },
              { id: 'd', text: 'Camino a casa.' }
            ],
            correctAnswerId: 'a',
            explanation: '타다 (subir/tomar) + -고 (y luego) + 가요 (ir).'
          },
          {
            id: 'u5-l2-e3',
            type: 'multiple-choice',
            prompt: '¿Cuánto tiempo tarda? "삼십 분쯤 걸려요"',
            koreanVoiceText: '삼십 분쯤 걸려요',
            options: [
              { id: 'a', text: 'Tarda unos 30 minutos.', isCorrect: true },
              { id: 'b', text: 'Cuesta 30 wones.' },
              { id: 'c', text: 'Son las 3:30.' },
              { id: 'd', text: 'Queda a 30 metros.' }
            ],
            correctAnswerId: 'a',
            explanation: '걸리다 significa "tardar (tiempo)" y 쯤 significa "aproximadamente".'
          }
        ]
      },
      {
        id: 'u5-l3',
        unitId: 5,
        lessonNumber: 15,
        title: 'Salud y Cuerpo',
        koreanTitle: '건강과 병원',
        description: '머리, 배, 목, 아파요, 약국, 감기.',
        icon: '🏥',
        color: 'orange',
        totalSteps: 3,
        unlocked: false,
        completedSteps: 0,
        stars: 0,
        exercises: [
          {
            id: 'u5-l3-e1',
            type: 'match-pairs',
            prompt: 'Empareja partes del cuerpo y salud',
            pairs: [
              { id: 'p1', left: '머리', leftSub: 'meori', right: 'Cabeza' },
              { id: 'p2', left: '배', leftSub: 'bae', right: 'Estómago / Panza' },
              { id: 'p3', left: '병원', leftSub: 'byeongwon', right: 'Hospital / Clínica' },
              { id: 'p4', left: '약국', leftSub: 'yakguk', right: 'Farmacia' }
            ],
            explanation: 'Para decir que te duele algo: [parte] + 이/가 아파요.'
          },
          {
            id: 'u5-l3-e2',
            type: 'word-order',
            prompt: 'Ordena: "Me duele la cabeza." (머리가 아파요)',
            wordBank: ['아파요', '머리가', '병원에', '가요'],
            correctSentence: ['머리가', '아파요'],
            explanation: '아프다 se conjuga como 아파요.'
          },
          {
            id: 'u5-l3-e3',
            type: 'multiple-choice',
            prompt: '¿Qué significa "감기에 걸렸어요"?',
            koreanVoiceText: '감기에 걸렸어요',
            options: [
              { id: 'a', text: 'Me dio gripa / resfriado.', isCorrect: true },
              { id: 'b', text: 'Tomé medicina.' },
              { id: 'c', text: 'Estoy muy sano.' },
              { id: 'd', text: 'Voy a descansar.' }
            ],
            correctAnswerId: 'a',
            explanation: '감기 (resfriado) + 에 걸리다 (contraer una enfermedad).'
          }
        ]
      }
    ]
  },
  {
    id: 6,
    sejongBook: 'TOPIK I',
    title: 'Unidad 6: Gramática Esencial TOPIK I',
    subtitle: 'TOPIK I 필수 문법',
    description: 'Conectores de causa, contraste, permiso, prohibición y capacidad.',
    themeColor: 'red',
    nodes: [
      {
        id: 'u6-l1',
        unitId: 6,
        lessonNumber: 16,
        title: 'Causas y Conectores',
        koreanTitle: '이유와 연결',
        description: '-아/어서 (porque), -고 (y), -지만 (pero), -(으)니까.',
        icon: '🔗',
        color: 'red',
        totalSteps: 3,
        unlocked: false,
        completedSteps: 0,
        stars: 0,
        exercises: [
          {
            id: 'u6-l1-e1',
            type: 'multiple-choice',
            prompt: '¿Qué significa "비가 와서 집에 있어요"?',
            koreanVoiceText: '비가 와서 집에 있어요',
            options: [
              { id: 'a', text: 'Como llueve, estoy en casa.', isCorrect: true },
              { id: 'b', text: 'Aunque llueva, saldré.' },
              { id: 'c', text: 'Llueve pero hace calor.' },
              { id: 'd', text: 'Mañana lloverá.' }
            ],
            correctAnswerId: 'a',
            explanation: '-아/어서 conecta una causa natural con su resultado.'
          },
          {
            id: 'u6-l1-e2',
            type: 'word-order',
            prompt: 'Ordena: "Es caro, pero es bonito." (비싸지만 예뻐요)',
            wordBank: ['예뻐요', '비싸지만', '맛있어요'],
            correctSentence: ['비싸지만', '예뻐요'],
            explanation: '-지만 equivale a "pero" entre dos cláusulas.'
          },
          {
            id: 'u6-l1-e3',
            type: 'multiple-choice',
            prompt: 'Completa: 시간이 없___ 택시를 타세요. (Como no hay tiempo, tome un taxi)',
            options: [
              { id: 'a', text: '으니까', isCorrect: true },
              { id: 'b', text: '지만' },
              { id: 'c', text: '고' },
              { id: 'd', text: '도' }
            ],
            correctAnswerId: 'a',
            explanation: 'Con imperativos o sugerencias (-세요, -ㅂ시다) se usa -(으)니까 en lugar de -아/어서.'
          }
        ]
      },
      {
        id: 'u6-l2',
        unitId: 6,
        lessonNumber: 17,
        title: 'Permiso, Prohibición y Poder',
        koreanTitle: '허락과 능력',
        description: '-아/어도 되다, -(으)면 안 되다, -(으)ㄹ 수 있다.',
        icon: '🛡️',
        color: 'red',
        totalSteps: 3,
        unlocked: false,
        completedSteps: 0,
        stars: 0,
        exercises: [
          {
            id: 'u6-l2-e1',
            type: 'multiple-choice',
            prompt: '¿Qué significa "사진을 찍어도 돼요?"?',
            koreanVoiceText: '사진을 찍어도 돼요?',
            options: [
              { id: 'a', text: '¿Puedo tomar una foto?', isCorrect: true },
              { id: 'b', text: 'No tome fotos aquí.' },
              { id: 'c', text: 'Tomé muchas fotos.' },
              { id: 'd', text: '¿Dónde está la cámara?' }
            ],
            correctAnswerId: 'a',
            explanation: '-아/어도 되다 se usa para pedir permiso.'
          },
          {
            id: 'u6-l2-e2',
            type: 'multiple-choice',
            prompt: '¿Qué expresa "여기에서 담배를 피우면 안 돼요"?',
            koreanVoiceText: '여기에서 담배를 피우면 안 돼요',
            options: [
              { id: 'a', text: 'No se puede fumar aquí (prohibido).', isCorrect: true },
              { id: 'b', text: 'Puede fumar aquí.' },
              { id: 'c', text: 'Fumo todos los días.' },
              { id: 'd', text: 'No tengo cigarrillos.' }
            ],
            correctAnswerId: 'a',
            explanation: '-(으)면 안 돼요 indica prohibición.'
          },
          {
            id: 'u6-l2-e3',
            type: 'word-order',
            prompt: 'Ordena: "Puedo hablar coreano." (한국어를 할 수 있어요)',
            wordBank: ['있어요', '할 수', '한국어를', '없어요'],
            correctSentence: ['한국어를', '할 수', '있어요'],
            explanation: '-(으)ㄹ 수 있다 expresa capacidad o posibilidad.'
          }
        ]
      }
    ]
  },
  {
    id: 7,
    sejongBook: 'TOPIK II',
    title: 'Unidad 7: Intermedio TOPIK II',
    subtitle: 'TOPIK II 중급',
    description: 'Experiencias, obligación, simultaneidad y estilo indirecto.',
    themeColor: 'purple',
    nodes: [
      {
        id: 'u7-l1',
        unitId: 7,
        lessonNumber: 18,
        title: 'Experiencia y Obligación',
        koreanTitle: '경험과 의무',
        description: '-아/어 보다, -아/어 본 적이 있다, -아/어야 하다.',
        icon: '🧭',
        color: 'purple',
        totalSteps: 3,
        unlocked: false,
        completedSteps: 0,
        stars: 0,
        exercises: [
          {
            id: 'u7-l1-e1',
            type: 'multiple-choice',
            prompt: '¿Qué significa "김치를 먹어 본 적이 있어요"?',
            koreanVoiceText: '김치를 먹어 본 적이 있어요',
            options: [
              { id: 'a', text: 'He probado / comido kimchi alguna vez.', isCorrect: true },
              { id: 'b', text: 'Tengo que comer kimchi.' },
              { id: 'c', text: 'No quiero probar kimchi.' },
              { id: 'd', text: 'Compro kimchi cada semana.' }
            ],
            correctAnswerId: 'a',
            explanation: '-아/어 본 적이 있다 indica haber tenido una experiencia en la vida.'
          },
          {
            id: 'u7-l1-e2',
            type: 'multiple-choice',
            prompt: '¿Qué expresa "내일 일찍 일어나야 해요"?',
            koreanVoiceText: '내일 일찍 일어나야 해요',
            options: [
              { id: 'a', text: 'Mañana tengo que levantarme temprano.', isCorrect: true },
              { id: 'b', text: 'Mañana puedo dormir tarde.' },
              { id: 'c', text: 'Ayer me levanté temprano.' },
              { id: 'd', text: 'Quiero levantarme temprano.' }
            ],
            correctAnswerId: 'a',
            explanation: '-아/어야 하다 / 되다 expresa obligación ("tener que...").'
          },
          {
            id: 'u7-l1-e3',
            type: 'word-order',
            prompt: 'Ordena: "Intenta leer este libro." (이 책을 읽어 보세요)',
            wordBank: ['보세요', '읽어', '책을', '이'],
            correctSentence: ['이', '책을', '읽어', '보세요'],
            explanation: '-아/어 보세요 significa "intenta / prueba hacer algo".'
          }
        ]
      },
      {
        id: 'u7-l2',
        unitId: 7,
        lessonNumber: 19,
        title: 'Simultaneidad y Estilo Indirecto',
        koreanTitle: '동시 동작과 간접화법',
        description: '-(으)면서 (mientras), -기 때문에 (debido a), -다고 하다.',
        icon: '🎓',
        color: 'purple',
        totalSteps: 3,
        unlocked: false,
        completedSteps: 0,
        stars: 0,
        exercises: [
          {
            id: 'u7-l2-e1',
            type: 'multiple-choice',
            prompt: '¿Qué significa "음악을 들으면서 공부해요"?',
            koreanVoiceText: '음악을 들으면서 공부해요',
            options: [
              { id: 'a', text: 'Estudio mientras escucho música.', isCorrect: true },
              { id: 'b', text: 'Escucho música después de estudiar.' },
              { id: 'c', text: 'No estudio cuando hay música.' },
              { id: 'd', text: 'Prefiero la música al estudio.' }
            ],
            correctAnswerId: 'a',
            explanation: '-(으)면서 indica dos acciones simultáneas realizadas por la misma persona.'
          },
          {
            id: 'u7-l2-e2',
            type: 'multiple-choice',
            prompt: '¿Qué indica "친구가 내일 온다고 했어요"?',
            koreanVoiceText: '친구가 내일 온다고 했어요',
            options: [
              { id: 'a', text: 'Mi amigo dijo que vendrá mañana.', isCorrect: true },
              { id: 'b', text: 'Mi amigo vino ayer.' },
              { id: 'c', text: 'Mi amigo no puede venir.' },
              { id: 'd', text: 'Voy con mi amigo mañana.' }
            ],
            correctAnswerId: 'a',
            explanation: '-ㄴ/는다고 하다 reporta lo que otra persona dijo (estilo indirecto).'
          },
          {
            id: 'u7-l2-e3',
            type: 'dialogue-reading',
            prompt: 'Lectura nivel TOPIK II',
            dialogueTitle: 'Planes de intercambio',
            dialogueContext: 'Jihun cuenta su experiencia estudiando idiomas.',
            dialogueLines: [
              { speaker: '지훈', korean: '한국 문화에 관심이 많기 때문에 한국어를 배우기 시작했어요.', romanization: 'Hanguk munhwae gwansimi manki ttaemune hangugeoreul baeugi sijakhaesseoyo.', spanish: 'Como tengo mucho interés en la cultura coreana, empecé a aprender coreano.', audioText: '한국 문화에 관심이 많기 때문에 한국어를 배우기 시작했어요.' },
              { speaker: '수진', korean: '저도 내년에 서울에서 공부해 보고 싶어요.', romanization: 'Jeodo naenyeone Seoureseo gongbuhae bogo sipeoyo.', spanish: 'Yo también quiero intentar estudiar en Seúl el próximo año.', audioText: '저도 내년에 서울에서 공부해 보고 싶어요.' }
            ],
            explanation: '-기 때문에 ("debido a / porque") es muy frecuente en textos escritos de TOPIK.'
          }
        ]
      }
    ]
  }
];

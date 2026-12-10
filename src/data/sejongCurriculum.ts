import { Unit } from '../types';

export const sejongCurriculum: Unit[] = [
  {
    id: 0,
    sejongBook: 'Hangul',
    title: 'Unidad 0: Fundamentos de Hangul',
    subtitle: '한글 기초',
    description: 'Domina el alfabeto coreano: consonantes, vocales, sílabas y batchim.',
    themeColor: 'green',
    nodes: [
      {
        id: 'u0-l1',
        unitId: 0,
        lessonNumber: 0,
        title: 'Vocales Básicas',
        koreanTitle: '기본 모음',
        description: 'Aprende ㅏ, ㅓ, ㅗ, ㅜ, ㅡ, ㅣ y su sonido exacto.',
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
              { id: 'a', text: 'ㅜ (u)', isCorrect: false },
              { id: 'b', text: 'ㅗ (o)', isCorrect: true },
              { id: 'c', text: 'ㅡ (eu)', isCorrect: false },
              { id: 'd', text: 'ㅣ (i)', isCorrect: false }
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
            explanation: 'Las vocales básicas se construyen con trazos inspirados en el cielo (·), la tierra (ㅡ) y el ser humano (ㅣ).'
          },
          {
            id: 'u0-l1-e4',
            type: 'multiple-choice',
            prompt: '¿Cómo se lee la sílaba 우유?',
            koreanVoiceText: '우유',
            options: [
              { id: 'a', text: 'uyu (leche)', isCorrect: true },
              { id: 'b', text: 'oyo', isCorrect: false },
              { id: 'c', text: 'aya', isCorrect: false },
              { id: 'd', text: 'eui', isCorrect: false }
            ],
            correctAnswerId: 'a',
            explanation: '우 (u) + 유 (yu) = 우유 (uyu), que significa "leche" en coreano.'
          }
        ]
      },
      {
        id: 'u0-l2',
        unitId: 0,
        lessonNumber: 0,
        title: 'Consonantes Básicas',
        koreanTitle: '기본 자음',
        description: 'ㄱ, ㄴ, ㄷ, ㄹ, ㅁ, ㅂ, ㅅ, ㅇ, ㅈ y consonantes aspiradas.',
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
            explanation: 'ㅇ (Ieung) no tiene sonido al principio de la sílaba (ej. 아 = a), pero al final suena como "ng".'
          },
          {
            id: 'u0-l2-e2',
            type: 'listening',
            prompt: 'Escucha la sílaba y elige la correcta',
            koreanVoiceText: '가',
            options: [
              { id: 'a', text: '나 (na)', isCorrect: false },
              { id: 'b', text: '가 (ga)', isCorrect: true },
              { id: 'c', text: '다 (da)', isCorrect: false },
              { id: 'd', text: '마 (ma)', isCorrect: false }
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
              { id: 'b', text: 'Agua', isCorrect: false },
              { id: 'c', text: 'Casa', isCorrect: false },
              { id: 'd', text: 'Libro', isCorrect: false }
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
        title: 'Batchim y Sílabas',
        koreanTitle: '받침과 음절',
        description: 'Consonantes finales (받침) y bloques silábicos.',
        icon: '🧱',
        color: 'green',
        totalSteps: 3,
        unlocked: false,
        completedSteps: 0,
        stars: 0,
        exercises: [
          {
            id: 'u0-l3-e1',
            type: 'multiple-choice',
            prompt: 'En la palabra 한국 (han-guk, Corea), ¿qué es ㄱ en 국?',
            koreanVoiceText: '한국',
            options: [
              { id: 'a', text: 'Consonante final (Batchim)', isCorrect: true },
              { id: 'b', text: 'Vocal compuesta', isCorrect: false },
              { id: 'c', text: 'Consonante muda', isCorrect: false },
              { id: 'd', text: 'Diptongo', isCorrect: false }
            ],
            correctAnswerId: 'a',
            explanation: 'La consonante que se coloca abajo en un bloque silábico se llama 받침 (batchim).'
          },
          {
            id: 'u0-l3-e2',
            type: 'match-pairs',
            prompt: 'Une estas palabras básicas con su significado',
            pairs: [
              { id: 'p1', left: '한국', leftSub: 'hanguk', right: 'Corea' },
              { id: 'p2', left: '밥', leftSub: 'bap', right: 'Arroz / Comida' },
              { id: 'p3', left: '물', leftSub: 'mul', right: 'Agua' },
              { id: 'p4', left: '집', leftSub: 'jip', right: 'Casa' }
            ],
            explanation: 'Todas estas palabras usan batchim al final de la sílaba.'
          },
          {
            id: 'u0-l3-e3',
            type: 'listening',
            prompt: 'Escucha y selecciona la palabra que oyes',
            koreanVoiceText: '사랑',
            options: [
              { id: 'a', text: '사람 (persona)', isCorrect: false },
              { id: 'b', text: '사랑 (amor)', isCorrect: true },
              { id: 'c', text: '사과 (manzana)', isCorrect: false },
              { id: 'd', text: '가방 (mochila)', isCorrect: false }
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
    title: 'Unidad 1: Saludos y Presentación',
    subtitle: '인사와 자기소개',
    description: 'Saluda con cortesía, preséntate y pregunta nombres y nacionalidades.',
    themeColor: 'blue',
    nodes: [
      {
        id: 'u1-l1',
        unitId: 1,
        lessonNumber: 1,
        title: 'Saludos Esenciales',
        koreanTitle: '인사',
        description: 'Hola, gracias, perdón y despedidas en coreano.',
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
            explanation: '안녕하세요 (Annyeonghaseyo) es el saludo estándar educado en cualquier momento del día.'
          },
          {
            id: 'u1-l1-e2',
            type: 'match-pairs',
            prompt: 'Empareja las expresiones de cortesía',
            pairs: [
              { id: 'p1', left: '안녕하세요', leftSub: 'Annyeonghaseyo', right: 'Hola' },
              { id: 'p2', left: '감사합니다', leftSub: 'Gamsahamnida', right: 'Muchas gracias' },
              { id: 'p3', left: '죄송합니다', leftSub: 'Joesonghamnida', right: 'Lo siento' },
              { id: 'p4', left: '네 / 아니요', leftSub: 'Ne / Aniyo', right: 'Sí / No' }
            ],
            explanation: 'Estas 4 expresiones son fundamentales en cualquier conversación en Corea.'
          },
          {
            id: 'u1-l1-e3',
            type: 'listening',
            prompt: 'Escucha el audio y elige la traducción',
            koreanVoiceText: '감사합니다',
            options: [
              { id: 'a', text: 'Hola', isCorrect: false },
              { id: 'b', text: 'Adiós', isCorrect: false },
              { id: 'c', text: 'Muchas gracias', isCorrect: true },
              { id: 'd', text: 'Mucho gusto', isCorrect: false }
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
        description: 'Usa 저는 + nombre + 이에요/예요 y habla de profesiones.',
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
              { id: 'a', text: '이에요 (porque termina en consonante)', isCorrect: true },
              { id: 'b', text: '예요 (porque termina en vocal)', isCorrect: false },
              { id: 'c', text: '가', isCorrect: false },
              { id: 'd', text: '를', isCorrect: false }
            ],
            correctAnswerId: 'a',
            explanation: '학생 termina en batchim ㅇ, por eso se usa 이에요: 학생이에요 (Soy estudiante).'
          },
          {
            id: 'u1-l2-e2',
            type: 'word-order',
            prompt: 'Ordena la oración: "Yo soy estudiante."',
            wordBank: ['학생이에요', '저는', '선생님', '아니요'],
            correctSentence: ['저는', '학생이에요'],
            explanation: 'En coreano el orden es Sujeto (저는) + Sustantivo+verbo ser (학생이에요).'
          },
          {
            id: 'u1-l2-e3',
            type: 'match-pairs',
            prompt: 'Une las profesiones y nacionalidades',
            pairs: [
              { id: 'p1', left: '학생', leftSub: 'haksaeng', right: 'Estudiante' },
              { id: 'p2', left: '선생님', leftSub: 'seonsaengnim', right: 'Profesor/a' },
              { id: 'p3', left: '회사원', leftSub: 'hoesawon', right: 'Oficinista' },
              { id: 'p4', left: '한국 사람', leftSub: 'hanguk saram', right: 'Persona coreana' }
            ],
            explanation: 'Para decir tu nacionalidad solo agrega 사람 (persona) después del país.'
          },
          {
            id: 'u1-l2-e4',
            type: 'word-order',
            prompt: 'Construye: "Yo soy mexicano/a" (멕시코 사람)',
            wordBank: ['사람이에요', '저는', '멕시코', '친구'],
            correctSentence: ['저는', '멕시코', '사람이에요'],
            explanation: '저는 멕시코 사람이에요 = Yo soy de México / mexicano(a).'
          }
        ]
      },
      {
        id: 'u1-l3',
        unitId: 1,
        lessonNumber: 3,
        title: 'Esto y Eso (이것/그것)',
        koreanTitle: '이것, 그것, 저것',
        description: 'Señala objetos cercanos y lejanos: 책, 가방, 커피.',
        icon: '🎒',
        color: 'blue',
        totalSteps: 3,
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
              { id: 'b', text: 'Aquello es una mochila.', isCorrect: false },
              { id: 'c', text: 'Eso es café.', isCorrect: false },
              { id: 'd', text: 'No tengo libro.', isCorrect: false }
            ],
            correctAnswerId: 'a',
            explanation: '이것 (esto) + 은 (partícula de tema) + 책 (libro) + 이에요 (es).'
          },
          {
            id: 'u1-l3-e2',
            type: 'match-pairs',
            prompt: 'Empareja objetos cotidianos',
            pairs: [
              { id: 'p1', left: '책', leftSub: 'chaek', right: 'Libro' },
              { id: 'p2', left: '가방', leftSub: 'gabang', right: 'Mochila / Bolsa' },
              { id: 'p3', left: '핸드폰', leftSub: 'haendeupon', right: 'Celular' },
              { id: 'p4', left: '커피', leftSub: 'keopi', right: 'Café' }
            ],
            explanation: '핸드폰 y 커피 son préstamos del inglés adaptados al Hangul.'
          },
          {
            id: 'u1-l3-e3',
            type: 'word-order',
            prompt: 'Ordena: "¿Qué es esto?"',
            wordBank: ['뭐예요?', '이것은', '어디', '책'],
            correctSentence: ['이것은', '뭐예요?'],
            explanation: '뭐예요? significa "¿Qué es?".'
          }
        ]
      }
    ]
  },
  {
    id: 2,
    sejongBook: 'Sejong 1',
    title: 'Unidad 2: Vida Diaria y Lugares',
    subtitle: '일상생활과 장소',
    description: 'Verbos en presente (-아요/어요), partículas de lugar y números.',
    themeColor: 'orange',
    nodes: [
      {
        id: 'u2-l1',
        unitId: 2,
        lessonNumber: 4,
        title: 'Verbos en Presente (-아요/어요)',
        koreanTitle: '현재 시제',
        description: 'Conjuga 가요, 먹어요, 마셔요, 공부해요 y usa 을/를.',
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
              { id: 'b', text: '가어요', romanization: 'gaeoyo' },
              { id: 'c', text: '가해요', romanization: 'gahaeyo' },
              { id: 'd', text: '갔어요', romanization: 'gasseoyo' }
            ],
            correctAnswerId: 'a',
            explanation: 'La raíz 가 tiene la vocal ㅏ, por eso toma -아요 y se contrae a 가요.'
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
              { id: 'p3', left: '마셔요', leftSub: 'masyeoyo', right: 'Beber' },
              { id: 'p4', left: '공부해요', leftSub: 'gongbuhaeyo', right: 'Estudiar' }
            ],
            explanation: 'Todos los verbos terminados en 하다 se conjugan como 해요.'
          },
          {
            id: 'u2-l1-e4',
            type: 'listening',
            prompt: 'Escucha la frase y elige el significado',
            koreanVoiceText: '한국어를 공부해요',
            options: [
              { id: 'a', text: 'Estudio coreano.', isCorrect: true },
              { id: 'b', text: 'Voy a Corea.', isCorrect: false },
              { id: 'c', text: 'Como comida coreana.', isCorrect: false },
              { id: 'd', text: 'Soy estudiante coreano.', isCorrect: false }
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
        title: 'Lugares y Partículas (에 / 에서)',
        koreanTitle: '장소와 위치',
        description: 'Distingue destino (에) de lugar de acción (에서).',
        icon: '📍',
        color: 'orange',
        totalSteps: 3,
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
              { id: 'b', text: '에', isCorrect: false },
              { id: 'c', text: '를', isCorrect: false },
              { id: 'd', text: '은', isCorrect: false }
            ],
            correctAnswerId: 'a',
            explanation: '에서 indica el lugar donde ocurre una acción (estudiar, comer, trabajar).'
          },
          {
            id: 'u2-l2-e2',
            type: 'word-order',
            prompt: 'Ordena: "Voy a la escuela."',
            wordBank: ['가요', '학교에', '집에서', '먹어요'],
            correctSentence: ['학교에', '가요'],
            explanation: 'Con verbos de movimiento (가요, 와요) se usa la partícula 에 para el destino.'
          },
          {
            id: 'u2-l2-e3',
            type: 'dialogue-reading',
            prompt: 'Lee este diálogo sobre planes de hoy',
            dialogueTitle: '¿A dónde vas?',
            dialogueContext: 'Dos amigos hablan frente a la estación.',
            dialogueLines: [
              { speaker: '수진', korean: '어디에 가요?', romanization: 'Eodie gayo?', spanish: '¿A dónde vas?', audioText: '어디에 가요?' },
              { speaker: '지훈', korean: '카페에 가요. 거기에서 한국어를 공부해요.', romanization: 'Kapee gayo. Geogieseo hangugeoreul gongbuhaeyo.', spanish: 'Voy a la cafetería. Ahí estudio coreano.', audioText: '카페에 가요. 거기에서 한국어를 공부해요.' }
            ],
            explanation: 'Observa cómo 카페에 (destino con 가요) y 거기에서 (acción con 공부해요) se usan juntos.'
          }
        ]
      },
      {
        id: 'u2-l3',
        unitId: 2,
        lessonNumber: 6,
        title: 'Números y Hora',
        koreanTitle: '숫자와 시간',
        description: 'Sistemas sino-coreano (일, 이, 삼) y nativo (하나, 둘, 셋).',
        icon: '🕒',
        color: 'orange',
        totalSteps: 3,
        unlocked: false,
        completedSteps: 0,
        stars: 0,
        exercises: [
          {
            id: 'u2-l3-e1',
            type: 'match-pairs',
            prompt: 'Empareja los números sino-coreanos (fechas, dinero, minutos)',
            pairs: [
              { id: 'p1', left: '일', leftSub: 'il', right: '1' },
              { id: 'p2', left: '이', leftSub: 'i', right: '2' },
              { id: 'p3', left: '삼', leftSub: 'sam', right: '3' },
              { id: 'p4', left: '십', leftSub: 'sip', right: '10' }
            ],
            explanation: 'Los números sino-coreanos se usan para precios, fechas, minutos y teléfonos.'
          },
          {
            id: 'u2-l3-e2',
            type: 'match-pairs',
            prompt: 'Empareja los números nativos (horas y edad)',
            pairs: [
              { id: 'p1', left: '하나 (한)', leftSub: 'hana', right: '1' },
              { id: 'p2', left: '둘 (두)', leftSub: 'dul', right: '2' },
              { id: 'p3', left: '셋 (세)', leftSub: 'set', right: '3' },
              { id: 'p4', left: '다섯', leftSub: 'daseot', right: '5' }
            ],
            explanation: 'Las horas (시) usan números nativos y los minutos (분) usan sino-coreanos.'
          },
          {
            id: 'u2-l3-e3',
            type: 'multiple-choice',
            prompt: '¿Qué hora es "세 시 십 분"?',
            koreanVoiceText: '세 시 십 분',
            options: [
              { id: 'a', text: '3:10', isCorrect: true },
              { id: 'b', text: '10:03', isCorrect: false },
              { id: 'c', text: '2:15', isCorrect: false },
              { id: 'd', text: '3:30', isCorrect: false }
            ],
            correctAnswerId: 'a',
            explanation: '세 시 (3 horas) + 십 분 (10 minutos) = 3:10.'
          }
        ]
      }
    ]
  },
  {
    id: 3,
    sejongBook: 'Sejong 2',
    title: 'Unidad 3: Pasado, Compras y Planes',
    subtitle: '과거, 쇼핑, 계획',
    description: 'Habla del pasado (-았/었어요), pide en tiendas y expresa planes.',
    themeColor: 'purple',
    nodes: [
      {
        id: 'u3-l1',
        unitId: 3,
        lessonNumber: 7,
        title: 'Tiempo Pasado (-았어요/었어요)',
        koreanTitle: '과거 시제',
        description: 'Cuenta qué hiciste ayer: 갔어요, 먹었어요, 했어요.',
        icon: '⏪',
        color: 'purple',
        totalSteps: 3,
        unlocked: false,
        completedSteps: 0,
        stars: 0,
        exercises: [
          {
            id: 'u3-l1-e1',
            type: 'multiple-choice',
            prompt: '¿Cómo se dice "Comí" (de 먹다)?',
            koreanVoiceText: '먹었어요',
            options: [
              { id: 'a', text: '먹었어요', romanization: 'meogeosseoyo', isCorrect: true },
              { id: 'b', text: '먹았어요', romanization: 'meogasseoyo' },
              { id: 'c', text: '먹해요', romanization: 'meokhaeyo' },
              { id: 'd', text: '먹어요', romanization: 'meogeoyo' }
            ],
            correctAnswerId: 'a',
            explanation: 'La vocal de 먹 es ㅓ (oscura), así que toma -었어요 → 먹었어요.'
          },
          {
            id: 'u3-l1-e2',
            type: 'word-order',
            prompt: 'Ordena: "Ayer fui al cine (영화관)."',
            wordBank: ['갔어요', '어제', '영화관에', '내일'],
            correctSentence: ['어제', '영화관에', '갔어요'],
            explanation: '어제 (ayer) + 영화관에 (al cine) + 갔어요 (fui).'
          },
          {
            id: 'u3-l1-e3',
            type: 'listening',
            prompt: 'Escucha y elige lo que hizo la persona',
            koreanVoiceText: '친구를 만났어요',
            options: [
              { id: 'a', text: 'Me reuní con un amigo.', isCorrect: true },
              { id: 'b', text: 'Compré un libro.', isCorrect: false },
              { id: 'c', text: 'Estudié en casa.', isCorrect: false },
              { id: 'd', text: 'Tomé café.', isCorrect: false }
            ],
            correctAnswerId: 'a',
            explanation: '만나다 (encontrarse/reunirse) en pasado es 만났어요.'
          }
        ]
      },
      {
        id: 'u3-l2',
        unitId: 3,
        lessonNumber: 8,
        title: 'Compras y Futuro (-(으)ㄹ 거예요)',
        koreanTitle: '쇼핑과 미래',
        description: 'Pregunta precios (얼마예요?), pide cosas (주세요) y habla del futuro.',
        icon: '🛍️',
        color: 'purple',
        totalSteps: 3,
        unlocked: false,
        completedSteps: 0,
        stars: 0,
        exercises: [
          {
            id: 'u3-l2-e1',
            type: 'multiple-choice',
            prompt: '¿Cómo preguntas "¿Cuánto cuesta?" en una tienda?',
            koreanVoiceText: '얼마예요?',
            options: [
              { id: 'a', text: '얼마예요?', romanization: 'Eolmayeyo?', isCorrect: true },
              { id: 'b', text: '어디예요?', romanization: 'Eodiyeyo?' },
              { id: 'c', text: '뭐예요?', romanization: 'Mwoyeyo?' },
              { id: 'd', text: '누구예요?', romanization: 'Nuguyeyo?' }
            ],
            correctAnswerId: 'a',
            explanation: '얼마예요? significa "¿Cuánto cuesta?" y es indispensable para comprar.'
          },
          {
            id: 'u3-l2-e2',
            type: 'word-order',
            prompt: 'Ordena: "Deme dos manzanas, por favor." (사과 두 개 주세요)',
            wordBank: ['주세요', '두 개', '사과', '있어요'],
            correctSentence: ['사과', '두 개', '주세요'],
            explanation: 'Objeto + cantidad (두 개) + 주세요 (deme por favor).'
          },
          {
            id: 'u3-l2-e3',
            type: 'multiple-choice',
            prompt: '¿Qué expresa "주말에 여행할 거예요"?',
            koreanVoiceText: '주말에 여행할 거예요',
            options: [
              { id: 'a', text: 'El fin de semana voy a viajar.', isCorrect: true },
              { id: 'b', text: 'El fin de semana viajé.', isCorrect: false },
              { id: 'c', text: 'No quiero viajar.', isCorrect: false },
              { id: 'd', text: 'Siempre viajo los lunes.', isCorrect: false }
            ],
            correctAnswerId: 'a',
            explanation: '-(으)ㄹ 거예요 expresa planes o intenciones futuras.'
          }
        ]
      }
    ]
  },
  {
    id: 4,
    sejongBook: 'TOPIK I',
    title: 'Unidad 4: Gramática TOPIK I & II',
    subtitle: '한국어 능력시험',
    description: 'Razones (-아/어서), permiso (-아/어도 되다), honoríficos y comprensión.',
    themeColor: 'red',
    nodes: [
      {
        id: 'u4-l1',
        unitId: 4,
        lessonNumber: 9,
        title: 'Causas y Conectores',
        koreanTitle: '이유와 연결',
        description: 'Usa -아/어서 (porque), -고 (y) y -지만 (pero).',
        icon: '🔗',
        color: 'red',
        totalSteps: 3,
        unlocked: false,
        completedSteps: 0,
        stars: 0,
        exercises: [
          {
            id: 'u4-l1-e1',
            type: 'multiple-choice',
            prompt: '¿Qué significa "비가 와서 집에 있어요"?',
            koreanVoiceText: '비가 와서 집에 있어요',
            options: [
              { id: 'a', text: 'Como llueve, estoy en casa.', isCorrect: true },
              { id: 'b', text: 'Aunque llueva, saldré.', isCorrect: false },
              { id: 'c', text: 'Llueve pero hace calor.', isCorrect: false },
              { id: 'd', text: 'Mañana lloverá.', isCorrect: false }
            ],
            correctAnswerId: 'a',
            explanation: '-아/어서 conecta una causa natural con su resultado.'
          },
          {
            id: 'u4-l1-e2',
            type: 'word-order',
            prompt: 'Ordena: "Es caro, pero es bonito." (비싸지만 예뻐요)',
            wordBank: ['예뻐요', '비싸지만', '맛있어요'],
            correctSentence: ['비싸지만', '예뻐요'],
            explanation: 'La terminación -지만 equivale a "pero" entre dos cláusulas.'
          },
          {
            id: 'u4-l1-e3',
            type: 'multiple-choice',
            prompt: '¿Qué significa "사진을 찍어도 돼요?"?',
            koreanVoiceText: '사진을 찍어도 돼요?',
            options: [
              { id: 'a', text: '¿Puedo tomar una foto?', isCorrect: true },
              { id: 'b', text: 'No tome fotos aquí.', isCorrect: false },
              { id: 'c', text: 'Tomé muchas fotos.', isCorrect: false },
              { id: 'd', text: '¿Dónde está la cámara?', isCorrect: false }
            ],
            correctAnswerId: 'a',
            explanation: '-아/어도 되다 se usa para pedir permiso ("¿Está bien si...?").'
          }
        ]
      }
    ]
  }
];

import { Flashcard } from '../types';

const now = new Date().toISOString();

const makeCard = (
  id: string,
  category: Flashcard['category'],
  korean: string,
  romanization: string,
  spanish: string,
  opts: Partial<Flashcard> = {}
): Flashcard => ({
  id,
  category,
  korean,
  romanization,
  spanish,
  srsLevel: 0,
  intervalDays: 0,
  nextReviewDate: now,
  timesReviewed: 0,
  timesCorrect: 0,
  ...opts
});

export const initialFlashcards: Flashcard[] = [
  // Consonants
  makeCard('fc-c-1', 'consonants', 'ㄱ', 'g / k', 'Giyeok (g suave / k)', { lessonNumber: 0, strokeCount: 2, exampleSentence: '가방 (gabang)', exampleTranslation: 'Mochila' }),
  makeCard('fc-c-2', 'consonants', 'ㄴ', 'n', 'Nieun (n)', { lessonNumber: 0, strokeCount: 2, exampleSentence: '나무 (namu)', exampleTranslation: 'Árbol' }),
  makeCard('fc-c-3', 'consonants', 'ㄷ', 'd / t', 'Digeut (d / t suave)', { lessonNumber: 0, strokeCount: 3, exampleSentence: '다리 (dari)', exampleTranslation: 'Puente / Pierna' }),
  makeCard('fc-c-4', 'consonants', 'ㄹ', 'r / l', 'Rieul (r suave / l final)', { lessonNumber: 0, strokeCount: 5, exampleSentence: '라면 (ramyeon)', exampleTranslation: 'Ramen' }),
  makeCard('fc-c-5', 'consonants', 'ㅁ', 'm', 'Mieum (m)', { lessonNumber: 0, strokeCount: 4, exampleSentence: '물 (mul)', exampleTranslation: 'Agua' }),
  makeCard('fc-c-6', 'consonants', 'ㅂ', 'b / p', 'Bieup (b / p suave)', { lessonNumber: 0, strokeCount: 4, exampleSentence: '밥 (bap)', exampleTranslation: 'Arroz / Comida' }),
  makeCard('fc-c-7', 'consonants', 'ㅅ', 's / sh', 'Siot (s / sh antes de ㅣ)', { lessonNumber: 0, strokeCount: 2, exampleSentence: '사랑 (sarang)', exampleTranslation: 'Amor' }),
  makeCard('fc-c-8', 'consonants', 'ㅇ', '- / ng', 'Ieung (muda al inicio, ng en batchim)', { lessonNumber: 0, strokeCount: 1, exampleSentence: '우유 (uyu)', exampleTranslation: 'Leche' }),
  makeCard('fc-c-9', 'consonants', 'ㅈ', 'j', 'Jieut (j / ch suave)', { lessonNumber: 0, strokeCount: 3, exampleSentence: '집 (jip)', exampleTranslation: 'Casa' }),
  makeCard('fc-c-10', 'consonants', 'ㅎ', 'h', 'Hieut (h aspirada)', { lessonNumber: 0, strokeCount: 3, exampleSentence: '하늘 (haneul)', exampleTranslation: 'Cielo' }),

  // Vowels
  makeCard('fc-v-1', 'vowels', 'ㅏ', 'a', 'Vocal A', { lessonNumber: 0, strokeCount: 2, exampleSentence: '아이 (ai)', exampleTranslation: 'Niño/a' }),
  makeCard('fc-v-2', 'vowels', 'ㅓ', 'eo', 'Vocal Eo (o abierta)', { lessonNumber: 0, strokeCount: 2, exampleSentence: '어머니 (eomeoni)', exampleTranslation: 'Madre' }),
  makeCard('fc-v-3', 'vowels', 'ㅗ', 'o', 'Vocal O', { lessonNumber: 0, strokeCount: 2, exampleSentence: '오늘 (oneul)', exampleTranslation: 'Hoy' }),
  makeCard('fc-v-4', 'vowels', 'ㅜ', 'u', 'Vocal U', { lessonNumber: 0, strokeCount: 2, exampleSentence: '우유 (uyu)', exampleTranslation: 'Leche' }),
  makeCard('fc-v-5', 'vowels', 'ㅡ', 'eu', 'Vocal Eu (labios planos)', { lessonNumber: 0, strokeCount: 1, exampleSentence: '으르렁', exampleTranslation: 'Gruñido' }),
  makeCard('fc-v-6', 'vowels', 'ㅣ', 'i', 'Vocal I', { lessonNumber: 0, strokeCount: 1, exampleSentence: '이름 (ireum)', exampleTranslation: 'Nombre' }),
  makeCard('fc-v-7', 'vowels', 'ㅘ', 'wa', 'Diptongo Wa (ㅗ + ㅏ)', { lessonNumber: 0, strokeCount: 4, exampleSentence: '과일 (gwail)', exampleTranslation: 'Fruta' }),
  makeCard('fc-v-8', 'vowels', 'ㅝ', 'wo', 'Diptongo Wo (ㅜ + ㅓ)', { lessonNumber: 0, strokeCount: 4, exampleSentence: '추워요 (chuwoyo)', exampleTranslation: 'Hace frío' }),

  // Phrases
  makeCard('fc-p-1', 'phrases', '안녕하세요', 'Annyeonghaseyo', 'Hola (educado)', { lessonNumber: 1, topikLevel: 'TOPIK 1', exampleSentence: '안녕하세요, 만나서 반갑습니다.', exampleTranslation: 'Hola, mucho gusto.' }),
  makeCard('fc-p-2', 'phrases', '감사합니다', 'Gamsahamnida', 'Muchas gracias', { lessonNumber: 1, topikLevel: 'TOPIK 1', exampleSentence: '도와주셔서 감사합니다.', exampleTranslation: 'Muchas gracias por ayudar.' }),
  makeCard('fc-p-3', 'phrases', '죄송합니다', 'Joesonghamnida', 'Lo siento / Disculpe', { lessonNumber: 1, topikLevel: 'TOPIK 1' }),
  makeCard('fc-p-4', 'phrases', '안녕히 가세요', 'Annyeonghi gaseyo', 'Adiós (a quien se va)', { lessonNumber: 1, topikLevel: 'TOPIK 1' }),
  makeCard('fc-p-5', 'phrases', '잘 먹겠습니다', 'Jal meokgesseumnida', '¡Buen provecho!', { lessonNumber: 8, topikLevel: 'TOPIK 1' }),
  makeCard('fc-p-6', 'phrases', '얼마예요?', 'Eolmayeyo?', '¿Cuánto cuesta?', { lessonNumber: 12, topikLevel: 'TOPIK 1' }),

  // Vocabulary
  makeCard('fc-w-1', 'vocabulary', '학생', 'haksaeng', 'Estudiante', { lessonNumber: 2, topikLevel: 'TOPIK 1', exampleSentence: '저는 학생이에요.', exampleTranslation: 'Soy estudiante.' }),
  makeCard('fc-w-2', 'vocabulary', '선생님', 'seonsaengnim', 'Profesor / Maestro', { lessonNumber: 2, topikLevel: 'TOPIK 1' }),
  makeCard('fc-w-3', 'vocabulary', '커피', 'keopi', 'Café', { lessonNumber: 3, topikLevel: 'TOPIK 1', exampleSentence: '커피를 마셔요.', exampleTranslation: 'Tomo café.' }),
  makeCard('fc-w-4', 'vocabulary', '도서관', 'doseogwan', 'Biblioteca', { lessonNumber: 5, topikLevel: 'TOPIK 1', exampleSentence: '도서관에서 공부해요.', exampleTranslation: 'Estudio en la biblioteca.' }),
  makeCard('fc-w-5', 'vocabulary', '비빔밥', 'bibimbap', 'Bibimbap (arroz con vegetales)', { lessonNumber: 8, topikLevel: 'TOPIK 1' }),
  makeCard('fc-w-6', 'vocabulary', '가족', 'gajok', 'Familia', { lessonNumber: 7, topikLevel: 'TOPIK 1', exampleSentence: '가족이 네 명이에요.', exampleTranslation: 'Mi familia es de 4 personas.' }),
  makeCard('fc-w-7', 'vocabulary', '지하철', 'jihacheol', 'Metro / Subterráneo', { lessonNumber: 14, topikLevel: 'TOPIK 1', exampleSentence: '지하철로 가요.', exampleTranslation: 'Voy en metro.' }),
  makeCard('fc-w-8', 'vocabulary', '병원', 'byeongwon', 'Hospital / Clínica', { lessonNumber: 15, topikLevel: 'TOPIK 1', exampleSentence: '아파서 병원에 가요.', exampleTranslation: 'Como estoy enfermo, voy al hospital.' }),
  makeCard('fc-w-9', 'vocabulary', '날씨', 'nalssi', 'Clima', { lessonNumber: 11, topikLevel: 'TOPIK 1', exampleSentence: '오늘 날씨가 좋아요.', exampleTranslation: 'Hoy hace buen clima.' }),
  makeCard('fc-w-10', 'vocabulary', '시간', 'sigan', 'Tiempo / Hora', { lessonNumber: 6, topikLevel: 'TOPIK 1', exampleSentence: '시간이 있어요?', exampleTranslation: '¿Tienes tiempo?' }),

  // TOPIK I & II
  makeCard('fc-t-1', 'topik', '경험', 'gyeongheom', 'Experiencia', { lessonNumber: 18, topikLevel: 'TOPIK 2', exampleSentence: '좋은 경험이었어요.', exampleTranslation: 'Fue una buena experiencia.' }),
  makeCard('fc-t-2', 'topik', '약속', 'yaksok', 'Promesa / Cita', { lessonNumber: 16, topikLevel: 'TOPIK 2', exampleSentence: '오늘 친구와 약속이 있어요.', exampleTranslation: 'Hoy tengo cita con un amigo.' }),
  makeCard('fc-t-3', 'topik', '문화', 'munhwa', 'Cultura', { lessonNumber: 19, topikLevel: 'TOPIK 2', exampleSentence: '한국 문화에 관심이 많아요.', exampleTranslation: 'Tengo mucho interés en la cultura coreana.' }),
  makeCard('fc-t-4', 'topik', '준비하다', 'junbihada', 'Preparar', { lessonNumber: 17, topikLevel: 'TOPIK 2', exampleSentence: '시험을 준비해요.', exampleTranslation: 'Me preparo para el examen.' }),
  makeCard('fc-t-5', 'topik', '노력하다', 'noryeokhada', 'Esforzarse', { lessonNumber: 18, topikLevel: 'TOPIK 3', exampleSentence: '열심히 노력할 거예요.', exampleTranslation: 'Me voy a esforzar mucho.' }),
  makeCard('fc-t-6', 'topik', '중요하다', 'jungyohada', 'Ser importante', { lessonNumber: 18, topikLevel: 'TOPIK 3', exampleSentence: '건강이 제일 중요해요.', exampleTranslation: 'La salud es lo más importante.' })
];

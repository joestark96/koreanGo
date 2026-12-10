export interface VocabItem {
  id: string;
  korean: string;
  romanization: string;
  spanish: string;
  category: 'saludos' | 'personas' | 'objetos' | 'verbos' | 'lugares' | 'tiempo' | 'topik';
  lesson: number;
  example?: string;
}

export const vocabularyList: VocabItem[] = [
  { id: 'v1', korean: '안녕하세요', romanization: 'Annyeonghaseyo', spanish: 'Hola', category: 'saludos', lesson: 1, example: '안녕하세요! 잘 지냈어요?' },
  { id: 'v2', korean: '감사합니다', romanization: 'Gamsahamnida', spanish: 'Muchas gracias', category: 'saludos', lesson: 1 },
  { id: 'v3', korean: '죄송합니다', romanization: 'Joesonghamnida', spanish: 'Lo siento', category: 'saludos', lesson: 1 },
  { id: 'v4', korean: '만나서 반갑습니다', romanization: 'Mannaseo bangapseumnida', spanish: 'Mucho gusto', category: 'saludos', lesson: 1 },
  { id: 'v5', korean: '학생', romanization: 'haksaeng', spanish: 'Estudiante', category: 'personas', lesson: 2, example: '저는 학생이에요.' },
  { id: 'v6', korean: '선생님', romanization: 'seonsaengnim', spanish: 'Profesor/a', category: 'personas', lesson: 2 },
  { id: 'v7', korean: '친구', romanization: 'chingu', spanish: 'Amigo/a', category: 'personas', lesson: 2, example: '친구를 만났어요.' },
  { id: 'v8', korean: '책', romanization: 'chaek', spanish: 'Libro', category: 'objetos', lesson: 3, example: '이것은 책이에요.' },
  { id: 'v9', korean: '가방', romanization: 'gabang', spanish: 'Mochila / Bolsa', category: 'objetos', lesson: 3 },
  { id: 'v10', korean: '커피', romanization: 'keopi', spanish: 'Café', category: 'objetos', lesson: 3, example: '커피를 마셔요.' },
  { id: 'v11', korean: '핸드폰', romanization: 'haendeupon', spanish: 'Celular', category: 'objetos', lesson: 3 },
  { id: 'v12', korean: '가다', romanization: 'gada', spanish: 'Ir (가요)', category: 'verbos', lesson: 4 },
  { id: 'v13', korean: '먹다', romanization: 'meokda', spanish: 'Comer (먹어요)', category: 'verbos', lesson: 4 },
  { id: 'v14', korean: '마시다', romanization: 'masida', spanish: 'Beber (마셔요)', category: 'verbos', lesson: 4 },
  { id: 'v15', korean: '공부하다', romanization: 'gongbuhada', spanish: 'Estudiar (공부해요)', category: 'verbos', lesson: 4 },
  { id: 'v16', korean: '학교', romanization: 'hakgyo', spanish: 'Escuela', category: 'lugares', lesson: 5, example: '학교에 가요.' },
  { id: 'v17', korean: '도서관', romanization: 'doseogwan', spanish: 'Biblioteca', category: 'lugares', lesson: 5, example: '도서관에서 공부해요.' },
  { id: 'v18', korean: '카페', romanization: 'kape', spanish: 'Cafetería', category: 'lugares', lesson: 5 },
  { id: 'v19', korean: '어제', romanization: 'eoje', spanish: 'Ayer', category: 'tiempo', lesson: 7 },
  { id: 'v20', korean: '오늘', romanization: 'oneul', spanish: 'Hoy', category: 'tiempo', lesson: 7 },
  { id: 'v21', korean: '내일', romanization: 'naeil', spanish: 'Mañana', category: 'tiempo', lesson: 8 },
  { id: 'v22', korean: '경험', romanization: 'gyeongheom', spanish: 'Experiencia', category: 'topik', lesson: 9 },
  { id: 'v23', korean: '약속', romanization: 'yaksok', spanish: 'Promesa / Cita', category: 'topik', lesson: 9 },
  { id: 'v24', korean: '문화', romanization: 'munhwa', spanish: 'Cultura', category: 'topik', lesson: 9 }
];

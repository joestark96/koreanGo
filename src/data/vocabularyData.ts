export type VocabCategory =
  | 'saludos'
  | 'personas'
  | 'familia'
  | 'objetos'
  | 'comida'
  | 'verbos'
  | 'adjetivos'
  | 'lugares'
  | 'tiempo'
  | 'numeros'
  | 'transporte'
  | 'salud'
  | 'topik';

export interface VocabItem {
  id: string;
  korean: string;
  romanization: string;
  spanish: string;
  category: VocabCategory;
  lesson: number;
  example?: string;
}

export const vocabularyList: VocabItem[] = [
  // Saludos y Cortesía (1-10)
  { id: 'v1', korean: '안녕하세요', romanization: 'Annyeonghaseyo', spanish: 'Hola (educado)', category: 'saludos', lesson: 1, example: '안녕하세요! 잘 지냈어요?' },
  { id: 'v2', korean: '감사합니다', romanization: 'Gamsahamnida', spanish: 'Muchas gracias', category: 'saludos', lesson: 1, example: '도와주셔서 감사합니다.' },
  { id: 'v3', korean: '고맙습니다', romanization: 'Gomapseumnida', spanish: 'Gracias', category: 'saludos', lesson: 1 },
  { id: 'v4', korean: '죄송합니다', romanization: 'Joesonghamnida', spanish: 'Lo siento / Disculpe', category: 'saludos', lesson: 1 },
  { id: 'v5', korean: '미안해요', romanization: 'Mianhaeyo', spanish: 'Perdón (estándar)', category: 'saludos', lesson: 1 },
  { id: 'v6', korean: '만나서 반갑습니다', romanization: 'Mannaseo bangapseumnida', spanish: 'Mucho gusto en conocerte', category: 'saludos', lesson: 1 },
  { id: 'v7', korean: '안녕히 가세요', romanization: 'Annyeonghi gaseyo', spanish: 'Adiós (a quien se va)', category: 'saludos', lesson: 1 },
  { id: 'v8', korean: '안녕히 계세요', romanization: 'Annyeonghi gyeseyo', spanish: 'Adiós (a quien se queda)', category: 'saludos', lesson: 1 },
  { id: 'v9', korean: '네 / 아니요', romanization: 'Ne / Aniyo', spanish: 'Sí / No', category: 'saludos', lesson: 1 },
  { id: 'v10', korean: '잘 먹겠습니다', romanization: 'Jal meokgesseumnida', spanish: '¡Buen provecho!', category: 'saludos', lesson: 8 },

  // Personas y Profesiones (11-20)
  { id: 'v11', korean: '학생', romanization: 'haksaeng', spanish: 'Estudiante', category: 'personas', lesson: 2, example: '저는 학생이에요.' },
  { id: 'v12', korean: '선생님', romanization: 'seonsaengnim', spanish: 'Profesor / Maestro', category: 'personas', lesson: 2, example: '선생님, 질문이 있어요.' },
  { id: 'v13', korean: '회사원', romanization: 'hoesawon', spanish: 'Oficinista / Empleado', category: 'personas', lesson: 2 },
  { id: 'v14', korean: '의사', romanization: 'uisa', spanish: 'Médico / Doctor', category: 'personas', lesson: 2 },
  { id: 'v15', korean: '요리사', romanization: 'yorisa', spanish: 'Cocinero / Chef', category: 'personas', lesson: 2 },
  { id: 'v16', korean: '가수', romanization: 'gasu', spanish: 'Cantante', category: 'personas', lesson: 2 },
  { id: 'v17', korean: '친구', romanization: 'chingu', spanish: 'Amigo/a', category: 'personas', lesson: 2, example: '친구를 만났어요.' },
  { id: 'v18', korean: '사람', romanization: 'saram', spanish: 'Persona', category: 'personas', lesson: 2, example: '저는 멕시코 사람이에요.' },
  { id: 'v19', korean: '남자', romanization: 'namja', spanish: 'Hombre', category: 'personas', lesson: 2 },
  { id: 'v20', korean: '여자', romanization: 'yeoja', spanish: 'Mujer', category: 'personas', lesson: 2 },

  // Familia (21-30)
  { id: 'v21', korean: '가족', romanization: 'gajok', spanish: 'Familia', category: 'familia', lesson: 7, example: '가족이 네 명이에요.' },
  { id: 'v22', korean: '어머니', romanization: 'eomeoni', spanish: 'Madre', category: 'familia', lesson: 7 },
  { id: 'v23', korean: '아버지', romanization: 'abeoji', spanish: 'Padre', category: 'familia', lesson: 7 },
  { id: 'v24', korean: '부모님', romanization: 'bumonim', spanish: 'Padres', category: 'familia', lesson: 7 },
  { id: 'v25', korean: '형', romanization: 'hyeong', spanish: 'Hermano mayor (de hombre)', category: 'familia', lesson: 7 },
  { id: 'v26', korean: '오빠', romanization: 'oppa', spanish: 'Hermano mayor (de mujer)', category: 'familia', lesson: 7 },
  { id: 'v27', korean: '누나', romanization: 'nuna', spanish: 'Hermana mayor (de hombre)', category: 'familia', lesson: 7 },
  { id: 'v28', korean: '언니', romanization: 'eonni', spanish: 'Hermana mayor (de mujer)', category: 'familia', lesson: 7 },
  { id: 'v29', korean: '동생', romanization: 'dongsaeng', spanish: 'Hermano/a menor', category: 'familia', lesson: 7 },
  { id: 'v30', korean: '할머니 / 할아버지', romanization: 'halmeoni / harabeoji', spanish: 'Abuela / Abuelo', category: 'familia', lesson: 7 },

  // Objetos Cotidianos (31-42)
  { id: 'v31', korean: '책', romanization: 'chaek', spanish: 'Libro', category: 'objetos', lesson: 3, example: '이것은 책이에요.' },
  { id: 'v32', korean: '가방', romanization: 'gabang', spanish: 'Mochila / Bolsa', category: 'objetos', lesson: 3 },
  { id: 'v33', korean: '핸드폰', romanization: 'haendeupon', spanish: 'Celular', category: 'objetos', lesson: 3 },
  { id: 'v34', korean: '컴퓨터', romanization: 'keompyuteo', spanish: 'Computadora', category: 'objetos', lesson: 3 },
  { id: 'v35', korean: '열쇠', romanization: 'yeolsoe', spanish: 'Llave', category: 'objetos', lesson: 3 },
  { id: 'v36', korean: '지갑', romanization: 'jigap', spanish: 'Cartera / Billetera', category: 'objetos', lesson: 3 },
  { id: 'v37', korean: '우산', romanization: 'usan', spanish: 'Paraguas', category: 'objetos', lesson: 3 },
  { id: 'v38', korean: '시계', romanization: 'sigye', spanish: 'Reloj', category: 'objetos', lesson: 3 },
  { id: 'v39', korean: '안경', romanization: 'angyeong', spanish: 'Lentes / Gafas', category: 'objetos', lesson: 3 },
  { id: 'v40', korean: '돈', romanization: 'don', spanish: 'Dinero', category: 'objetos', lesson: 3, example: '돈이 있어요.' },
  { id: 'v41', korean: '사진', romanization: 'sajin', spanish: 'Fotografía', category: 'objetos', lesson: 9 },
  { id: 'v42', korean: '선물', romanization: 'seonmul', spanish: 'Regalo', category: 'objetos', lesson: 12 },

  // Comida y Bebida (43-56)
  { id: 'v43', korean: '밥', romanization: 'bap', spanish: 'Arroz cocido / Comida', category: 'comida', lesson: 8, example: '밥을 먹어요.' },
  { id: 'v44', korean: '김치', romanization: 'gimchi', spanish: 'Kimchi', category: 'comida', lesson: 8 },
  { id: 'v45', korean: '비빔밥', romanization: 'bibimbap', spanish: 'Bibimbap (arroz con vegetales)', category: 'comida', lesson: 8 },
  { id: 'v46', korean: '불고기', romanization: 'bulgogi', spanish: 'Bulgogi (carne marinada)', category: 'comida', lesson: 8 },
  { id: 'v47', korean: '라면', romanization: 'ramyeon', spanish: 'Ramen coreano', category: 'comida', lesson: 8 },
  { id: 'v48', korean: '빵', romanization: 'ppang', spanish: 'Pan', category: 'comida', lesson: 8 },
  { id: 'v49', korean: '사과', romanization: 'sagwa', spanish: 'Manzana', category: 'comida', lesson: 12, example: '사과 두 개 주세요.' },
  { id: 'v50', korean: '물', romanization: 'mul', spanish: 'Agua', category: 'comida', lesson: 8, example: '물 주세요.' },
  { id: 'v51', korean: '우유', romanization: 'uyu', spanish: 'Leche', category: 'comida', lesson: 0 },
  { id: 'v52', korean: '커피', romanization: 'keopi', spanish: 'Café', category: 'comida', lesson: 3, example: '커피를 마셔요.' },
  { id: 'v53', korean: '차', romanization: 'cha', spanish: 'Té', category: 'comida', lesson: 8 },
  { id: 'v54', korean: '주스', romanization: 'juseu', spanish: 'Jugo', category: 'comida', lesson: 8 },
  { id: 'v55', korean: '고기', romanization: 'gogi', spanish: 'Carne', category: 'comida', lesson: 8 },
  { id: 'v56', korean: '과일', romanization: 'gwail', spanish: 'Fruta', category: 'comida', lesson: 12 },

  // Verbos Esenciales (57-76)
  { id: 'v57', korean: '가다', romanization: 'gada', spanish: 'Ir (가요)', category: 'verbos', lesson: 4 },
  { id: 'v58', korean: '오다', romanization: 'oda', spanish: 'Venir (와요)', category: 'verbos', lesson: 4 },
  { id: 'v59', korean: '먹다', romanization: 'meokda', spanish: 'Comer (먹어요)', category: 'verbos', lesson: 4 },
  { id: 'v60', korean: '마시다', romanization: 'masida', spanish: 'Beber (마셔요)', category: 'verbos', lesson: 4 },
  { id: 'v61', korean: '보다', romanization: 'boda', spanish: 'Ver / Mirar (봐요)', category: 'verbos', lesson: 4 },
  { id: 'v62', korean: '읽다', romanization: 'ikda', spanish: 'Leer (읽어요)', category: 'verbos', lesson: 4 },
  { id: 'v63', korean: '쓰다', romanization: 'sseuda', spanish: 'Escribir / Usar (써요)', category: 'verbos', lesson: 4 },
  { id: 'v64', korean: '듣다', romanization: 'deutda', spanish: 'Escuchar (들어요)', category: 'verbos', lesson: 4 },
  { id: 'v65', korean: '말하다', romanization: 'malhada', spanish: 'Hablar (말해요)', category: 'verbos', lesson: 4 },
  { id: 'v66', korean: '공부하다', romanization: 'gongbuhada', spanish: 'Estudiar (공부해요)', category: 'verbos', lesson: 4 },
  { id: 'v67', korean: '일하다', romanization: 'ilhada', spanish: 'Trabajar (일해요)', category: 'verbos', lesson: 4 },
  { id: 'v68', korean: '자다', romanization: 'jada', spanish: 'Dormir (자요)', category: 'verbos', lesson: 4 },
  { id: 'v69', korean: '일어나다', romanization: 'ireonada', spanish: 'Levantarse (일어나요)', category: 'verbos', lesson: 18 },
  { id: 'v70', korean: '만나다', romanization: 'mannada', spanish: 'Encontrarse / Reunirse (만나요)', category: 'verbos', lesson: 10 },
  { id: 'v71', korean: '사다', romanization: 'sada', spanish: 'Comprar (사요)', category: 'verbos', lesson: 12 },
  { id: 'v72', korean: '주다', romanization: 'juda', spanish: 'Dar (줘요)', category: 'verbos', lesson: 8 },
  { id: 'v73', korean: '좋아하다', romanization: 'joahada', spanish: 'Gustar (좋아해요)', category: 'verbos', lesson: 9 },
  { id: 'v74', korean: '요리하다', romanization: 'yorihada', spanish: 'Cocinar (요리해요)', category: 'verbos', lesson: 9 },
  { id: 'v75', korean: '운동하다', romanization: 'undonghada', spanish: 'Hacer ejercicio (운동해요)', category: 'verbos', lesson: 9 },
  { id: 'v76', korean: '여행하다', romanization: 'yeohaenghada', spanish: 'Viajar (여행해요)', category: 'verbos', lesson: 13 },

  // Adjetivos (77-88)
  { id: 'v77', korean: '좋다', romanization: 'jota', spanish: 'Bueno / Gustar (좋아요)', category: 'adjetivos', lesson: 9 },
  { id: 'v78', korean: '크다', romanization: 'keuda', spanish: 'Grande (커요)', category: 'adjetivos', lesson: 11 },
  { id: 'v79', korean: '작다', romanization: 'jakda', spanish: 'Pequeño (작아요)', category: 'adjetivos', lesson: 11 },
  { id: 'v80', korean: '많다', romanization: 'manta', spanish: 'Mucho (많아요)', category: 'adjetivos', lesson: 11 },
  { id: 'v81', korean: '적다', romanization: 'jeokda', spanish: 'Poco (적어요)', category: 'adjetivos', lesson: 11 },
  { id: 'v82', korean: '비싸다', romanization: 'bissada', spanish: 'Caro (비싸요)', category: 'adjetivos', lesson: 12 },
  { id: 'v83', korean: '싸다', romanization: 'ssada', spanish: 'Barato (싸요)', category: 'adjetivos', lesson: 12 },
  { id: 'v84', korean: '맛있다', romanization: 'masitda', spanish: 'Delicioso (맛있어요)', category: 'adjetivos', lesson: 8 },
  { id: 'v85', korean: '맵다', romanization: 'maepda', spanish: 'Picante (매워요)', category: 'adjetivos', lesson: 8 },
  { id: 'v86', korean: '덥다', romanization: 'deopda', spanish: 'Caluroso (더워요)', category: 'adjetivos', lesson: 11 },
  { id: 'v87', korean: '춥다', romanization: 'chupda', spanish: 'Frío (추워요)', category: 'adjetivos', lesson: 11 },
  { id: 'v88', korean: '예쁘다', romanization: 'yeppeuda', spanish: 'Bonito / Lindo (예뻐요)', category: 'adjetivos', lesson: 16 },

  // Lugares (89-98)
  { id: 'v89', korean: '집', romanization: 'jip', spanish: 'Casa', category: 'lugares', lesson: 5 },
  { id: 'v90', korean: '학교', romanization: 'hakgyo', spanish: 'Escuela', category: 'lugares', lesson: 5, example: '학교에 가요.' },
  { id: 'v91', korean: '도서관', romanization: 'doseogwan', spanish: 'Biblioteca', category: 'lugares', lesson: 5, example: '도서관에서 공부해요.' },
  { id: 'v92', korean: '카페', romanization: 'kape', spanish: 'Cafetería', category: 'lugares', lesson: 5 },
  { id: 'v93', korean: '식당', romanization: 'sikdang', spanish: 'Restaurante', category: 'lugares', lesson: 8 },
  { id: 'v94', korean: '회사', romanization: 'hoesa', spanish: 'Empresa / Oficina', category: 'lugares', lesson: 5 },
  { id: 'v95', korean: '영화관', romanization: 'yeonghwagwan', spanish: 'Cine', category: 'lugares', lesson: 10 },
  { id: 'v96', korean: '공원', romanization: 'gongwon', spanish: 'Parque', category: 'lugares', lesson: 5 },
  { id: 'v97', korean: '백화점', romanization: 'baekhwajeom', spanish: 'Tienda departamental', category: 'lugares', lesson: 12 },
  { id: 'v98', korean: '공항', romanization: 'gonghang', spanish: 'Aeropuerto', category: 'lugares', lesson: 14 },

  // Tiempo y Estaciones (99-108)
  { id: 'v99', korean: '어제', romanization: 'eoje', spanish: 'Ayer', category: 'tiempo', lesson: 10 },
  { id: 'v100', korean: '오늘', romanization: 'oneul', spanish: 'Hoy', category: 'tiempo', lesson: 6 },
  { id: 'v101', korean: '내일', romanization: 'naeil', spanish: 'Mañana', category: 'tiempo', lesson: 13 },
  { id: 'v102', korean: '주말', romanization: 'jumal', spanish: 'Fin de semana', category: 'tiempo', lesson: 13 },
  { id: 'v103', korean: '아침 / 점심 / 저녁', romanization: 'achim / jeomsim / jeonyeok', spanish: 'Mañana / Mediodía / Noche', category: 'tiempo', lesson: 6 },
  { id: 'v104', korean: '월요일', romanization: 'woryoil', spanish: 'Lunes', category: 'tiempo', lesson: 6 },
  { id: 'v105', korean: '금요일', romanization: 'geumyoil', spanish: 'Viernes', category: 'tiempo', lesson: 6 },
  { id: 'v106', korean: '봄 / 여름', romanization: 'bom / yeoreum', spanish: 'Primavera / Verano', category: 'tiempo', lesson: 11 },
  { id: 'v107', korean: '가을 / 겨울', romanization: 'gaeul / gyeoul', spanish: 'Otoño / Invierno', category: 'tiempo', lesson: 11 },
  { id: 'v108', korean: '시간', romanization: 'sigan', spanish: 'Tiempo / Hora', category: 'tiempo', lesson: 6 },

  // Transporte y Salud (109-116)
  { id: 'v109', korean: '지하철', romanization: 'jihacheol', spanish: 'Metro', category: 'transporte', lesson: 14 },
  { id: 'v110', korean: '버스', romanization: 'beoseu', spanish: 'Autobús', category: 'transporte', lesson: 14 },
  { id: 'v111', korean: '택시', romanization: 'taeksi', spanish: 'Taxi', category: 'transporte', lesson: 14 },
  { id: 'v112', korean: '오른쪽 / 왼쪽', romanization: 'oreunjjok / oenjjok', spanish: 'Derecha / Izquierda', category: 'transporte', lesson: 14 },
  { id: 'v113', korean: '병원', romanization: 'byeongwon', spanish: 'Hospital / Clínica', category: 'salud', lesson: 15 },
  { id: 'v114', korean: '약국', romanization: 'yakguk', spanish: 'Farmacia', category: 'salud', lesson: 15 },
  { id: 'v115', korean: '머리 / 배', romanization: 'meori / bae', spanish: 'Cabeza / Estómago', category: 'salud', lesson: 15 },
  { id: 'v116', korean: '감기', romanization: 'gamgi', spanish: 'Resfriado / Gripa', category: 'salud', lesson: 15, example: '감기에 걸렸어요.' },

  // TOPIK I & II (117-124)
  { id: 'v117', korean: '경험', romanization: 'gyeongheom', spanish: 'Experiencia', category: 'topik', lesson: 18, example: '좋은 경험이었어요.' },
  { id: 'v118', korean: '약속', romanization: 'yaksok', spanish: 'Promesa / Cita / Compromiso', category: 'topik', lesson: 16, example: '오늘 친구와 약속이 있어요.' },
  { id: 'v119', korean: '문화', romanization: 'munhwa', spanish: 'Cultura', category: 'topik', lesson: 19 },
  { id: 'v120', korean: '관심', romanization: 'gwansim', spanish: 'Interés', category: 'topik', lesson: 19, example: '한국 문화에 관심이 많아요.' },
  { id: 'v121', korean: '준비하다', romanization: 'junbihada', spanish: 'Preparar', category: 'topik', lesson: 17 },
  { id: 'v122', korean: '노력하다', romanization: 'noryeokhada', spanish: 'Esforzarse', category: 'topik', lesson: 18 },
  { id: 'v123', korean: '중요하다', romanization: 'jungyohada', spanish: 'Ser importante', category: 'topik', lesson: 18 },
  { id: 'v124', korean: '성공하다', romanization: 'seonggonghada', spanish: 'Tener éxito', category: 'topik', lesson: 19 }
];

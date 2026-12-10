export interface HangulChar {
  jamo: string;
  syllableExample: string;
  romanization: string;
  name: string;
  type: 'basic-consonant' | 'double-consonant' | 'basic-vowel' | 'compound-vowel';
  pronunciationTip: string;
  strokeCount: number;
}

export const basicConsonants: HangulChar[] = [
  { jamo: 'ㄱ', syllableExample: '가', romanization: 'g / k', name: '기역 (Giyeok)', type: 'basic-consonant', pronunciationTip: 'Suave entre "g" y "k" al inicio; "k" suave al final.', strokeCount: 2 },
  { jamo: 'ㄴ', syllableExample: '나', romanization: 'n', name: '니은 (Nieun)', type: 'basic-consonant', pronunciationTip: 'Igual que la "n" en español.', strokeCount: 2 },
  { jamo: 'ㄷ', syllableExample: '다', romanization: 'd / t', name: '디귿 (Digeut)', type: 'basic-consonant', pronunciationTip: 'Entre "d" y "t" suave.', strokeCount: 3 },
  { jamo: 'ㄹ', syllableExample: '라', romanization: 'r / l', name: '리을 (Rieul)', type: 'basic-consonant', pronunciationTip: 'Como "r" suave entre vocales; "l" al final de sílaba.', strokeCount: 5 },
  { jamo: 'ㅁ', syllableExample: '마', romanization: 'm', name: '미음 (Mieum)', type: 'basic-consonant', pronunciationTip: 'Igual que la "m" en español.', strokeCount: 4 },
  { jamo: 'ㅂ', syllableExample: '바', romanization: 'b / p', name: '비읍 (Bieup)', type: 'basic-consonant', pronunciationTip: 'Entre "b" y "p" suave.', strokeCount: 4 },
  { jamo: 'ㅅ', syllableExample: '사', romanization: 's / sh', name: '시옷 (Siot)', type: 'basic-consonant', pronunciationTip: 'Como "s"; suena como "sh" antes de ㅣ (시).', strokeCount: 2 },
  { jamo: 'ㅇ', syllableExample: '아', romanization: '- / ng', name: '이응 (Ieung)', type: 'basic-consonant', pronunciationTip: 'Muda al inicio de sílaba; "ng" al final (batchim).', strokeCount: 1 },
  { jamo: 'ㅈ', syllableExample: '자', romanization: 'j', name: '지읒 (Jieut)', type: 'basic-consonant', pronunciationTip: 'Como una "ch" o "y/j" inglesa suave.', strokeCount: 3 },
  { jamo: 'ㅊ', syllableExample: '차', romanization: 'ch', name: '치읓 (Chieut)', type: 'basic-consonant', pronunciationTip: 'Como "ch" aspirada con aire.', strokeCount: 4 },
  { jamo: 'ㅋ', syllableExample: '카', romanization: 'k', name: '키읔 (Kieuk)', type: 'basic-consonant', pronunciationTip: '"K" fuertemente aspirada (con aire).', strokeCount: 2 },
  { jamo: 'ㅌ', syllableExample: '타', romanization: 't', name: '티읕 (Tieut)', type: 'basic-consonant', pronunciationTip: '"T" fuertemente aspirada.', strokeCount: 4 },
  { jamo: 'ㅍ', syllableExample: '파', romanization: 'p', name: '피읖 (Pieup)', type: 'basic-consonant', pronunciationTip: '"P" fuertemente aspirada.', strokeCount: 4 },
  { jamo: 'ㅎ', syllableExample: '하', romanization: 'h', name: '히읗 (Hieut)', type: 'basic-consonant', pronunciationTip: 'Como la "h" inglesa aspirada (suave).', strokeCount: 3 }
];

export const doubleConsonants: HangulChar[] = [
  { jamo: 'ㄲ', syllableExample: '까', romanization: 'kk', name: '쌍기역 (Ssang-giyeok)', type: 'double-consonant', pronunciationTip: 'Sonido "k" tenso, sin aire.', strokeCount: 4 },
  { jamo: 'ㄸ', syllableExample: '따', romanization: 'tt', name: '쌍디귿 (Ssang-digeut)', type: 'double-consonant', pronunciationTip: 'Sonido "t" tenso, sin aire.', strokeCount: 6 },
  { jamo: 'ㅃ', syllableExample: '빠', romanization: 'pp', name: '쌍비읍 (Ssang-bieup)', type: 'double-consonant', pronunciationTip: 'Sonido "p" tenso, sin aire.', strokeCount: 8 },
  { jamo: 'ㅆ', syllableExample: '싸', romanization: 'ss', name: '쌍시옷 (Ssang-siot)', type: 'double-consonant', pronunciationTip: 'Sonido "s" fuerte y tenso.', strokeCount: 4 },
  { jamo: 'ㅉ', syllableExample: '짜', romanization: 'jj', name: '쌍지읒 (Ssang-jieut)', type: 'double-consonant', pronunciationTip: 'Sonido "ch/j" tenso, sin aire.', strokeCount: 6 }
];

export const basicVowels: HangulChar[] = [
  { jamo: 'ㅏ', syllableExample: '아', romanization: 'a', name: '아 (A)', type: 'basic-vowel', pronunciationTip: 'Igual que la "a" en español.', strokeCount: 2 },
  { jamo: 'ㅑ', syllableExample: '야', romanization: 'ya', name: '야 (Ya)', type: 'basic-vowel', pronunciationTip: 'Como "ya" en español.', strokeCount: 3 },
  { jamo: 'ㅓ', syllableExample: '어', romanization: 'eo', name: '어 (Eo)', type: 'basic-vowel', pronunciationTip: 'Entre "o" y "a", con la boca relajada.', strokeCount: 2 },
  { jamo: 'ㅕ', syllableExample: '여', romanization: 'yeo', name: '여 (Yeo)', type: 'basic-vowel', pronunciationTip: 'Como "yo" pero con sonido "eo".', strokeCount: 3 },
  { jamo: 'ㅗ', syllableExample: '오', romanization: 'o', name: '오 (O)', type: 'basic-vowel', pronunciationTip: 'Como la "o" redondeada en español.', strokeCount: 2 },
  { jamo: 'ㅛ', syllableExample: '요', romanization: 'yo', name: '요 (Yo)', type: 'basic-vowel', pronunciationTip: 'Como "yo" en español.', strokeCount: 3 },
  { jamo: 'ㅜ', syllableExample: '우', romanization: 'u', name: '우 (U)', type: 'basic-vowel', pronunciationTip: 'Como la "u" en español.', strokeCount: 2 },
  { jamo: 'ㅠ', syllableExample: '유', romanization: 'yu', name: '유 (Yu)', type: 'basic-vowel', pronunciationTip: 'Como "yu" en español.', strokeCount: 3 },
  { jamo: 'ㅡ', syllableExample: '으', romanization: 'eu', name: '으 (Eu)', type: 'basic-vowel', pronunciationTip: 'Sonrisa plana diciendo "u" sin redondear labios.', strokeCount: 1 },
  { jamo: 'ㅣ', syllableExample: '이', romanization: 'i', name: '이 (I)', type: 'basic-vowel', pronunciationTip: 'Igual que la "i" en español.', strokeCount: 1 }
];

export const compoundVowels: HangulChar[] = [
  { jamo: 'ㅐ', syllableExample: '애', romanization: 'ae', name: '애 (Ae)', type: 'compound-vowel', pronunciationTip: 'Similar a "e" abierta.', strokeCount: 3 },
  { jamo: 'ㅒ', syllableExample: '얘', romanization: 'yae', name: '얘 (Yae)', type: 'compound-vowel', pronunciationTip: 'Como "ye".', strokeCount: 4 },
  { jamo: 'ㅔ', syllableExample: '에', romanization: 'e', name: '에 (E)', type: 'compound-vowel', pronunciationTip: 'Igual que la "e" en español.', strokeCount: 3 },
  { jamo: 'ㅖ', syllableExample: '예', romanization: 'ye', name: '예 (Ye)', type: 'compound-vowel', pronunciationTip: 'Como "ye" en español.', strokeCount: 4 },
  { jamo: 'ㅘ', syllableExample: '와', romanization: 'wa', name: '와 (Wa)', type: 'compound-vowel', pronunciationTip: 'ㅗ + ㅏ = "wa" (gua).', strokeCount: 4 },
  { jamo: 'ㅙ', syllableExample: '왜', romanization: 'wae', name: '왜 (Wae)', type: 'compound-vowel', pronunciationTip: 'ㅗ + ㅐ = "wae" (güe).', strokeCount: 5 },
  { jamo: 'ㅚ', syllableExample: '외', romanization: 'oe', name: '외 (Oe)', type: 'compound-vowel', pronunciationTip: 'Hoy suena casi igual a "we".', strokeCount: 3 },
  { jamo: 'ㅝ', syllableExample: '워', romanization: 'wo', name: '워 (Wo)', type: 'compound-vowel', pronunciationTip: 'ㅜ + ㅓ = "wo".', strokeCount: 4 },
  { jamo: 'ㅞ', syllableExample: '웨', romanization: 'we', name: '웨 (We)', type: 'compound-vowel', pronunciationTip: 'ㅜ + ㅔ = "we".', strokeCount: 5 },
  { jamo: 'ㅟ', syllableExample: '위', romanization: 'wi', name: '위 (Wi)', type: 'compound-vowel', pronunciationTip: 'ㅜ + ㅣ = "wi" (güi).', strokeCount: 3 },
  { jamo: 'ㅢ', syllableExample: '의', romanization: 'ui', name: '의 (Ui)', type: 'compound-vowel', pronunciationTip: 'ㅡ + ㅣ = "ui" (a veces suena "e" o "i").', strokeCount: 2 }
];

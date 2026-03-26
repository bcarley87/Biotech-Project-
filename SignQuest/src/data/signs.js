const ALPHABET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('').map((letter) => ({
  id: `alpha-${letter}`,
  word: letter,
  hint: `Letter ${letter}`,
  category: 'alphabet',
  imageUrl: `https://www.lifeprint.com/asl101/fingerspelling/abc-gifs/${letter.toLowerCase()}.gif`,
}));

const WORD_LIST = [
  { word: 'Hello', hint: 'A greeting' },
  { word: 'Thank You', hint: 'Express gratitude' },
  { word: 'Please', hint: 'Polite request' },
  { word: 'Sorry', hint: 'Apologize' },
  { word: 'Yes', hint: 'Affirmative' },
  { word: 'No', hint: 'Negative' },
  { word: 'Help', hint: 'Ask for assistance' },
  { word: 'Water', hint: 'A drink' },
  { word: 'Food', hint: 'Something to eat' },
  { word: 'Love', hint: 'Deep affection' },
  { word: 'Friend', hint: 'A companion' },
  { word: 'Family', hint: 'Related people' },
  { word: 'School', hint: 'Place of learning' },
  { word: 'Name', hint: 'What you are called' },
  { word: 'Good', hint: 'Positive quality' },
  { word: 'Bad', hint: 'Negative quality' },
  { word: 'More', hint: 'Additional amount' },
  { word: 'Home', hint: 'Where you live' },
  { word: 'Work', hint: 'Employment or effort' },
  { word: 'Day', hint: 'A 24-hour period' },
];

const COMMON_WORDS = WORD_LIST.map(({ word, hint }) => {
  const slug = word.toLowerCase().replace(/\s+/g, '-');
  const first = word[0].toLowerCase();
  const first4 = word.toLowerCase().replace(/\s+/g, '').slice(0, 4);
  return {
    id: `w-${slug}`,
    word,
    hint,
    category: 'words',
    imageUrl: `https://www.handspeak.com/word/${first}/${first4}/${slug}.gif`,
  };
});

export { ALPHABET, COMMON_WORDS };

export function getSigns(category) {
  if (category === 'alphabet') return ALPHABET;
  if (category === 'words') return COMMON_WORDS;
  return [...ALPHABET, ...COMMON_WORDS];
}

export function sampleN(arr, count) {
  const shuffled = [...arr].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, count);
}

export function buildQuiz(signs, total = 10) {
  const questions = sampleN(signs, Math.min(total, signs.length));
  return questions.map((correct) => {
    const others = signs.filter((s) => s.id !== correct.id);
    const wrong = sampleN(others, 3);
    const choices = [...wrong, correct].sort(() => Math.random() - 0.5);
    return { correct, choices };
  });
}

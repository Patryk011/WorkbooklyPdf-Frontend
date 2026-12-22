import type { FieldType } from '@/api/generated/types.gen'

export const fieldInspectorMessages = {
  addAnswer: 'Dodaj wariant',
  addOption: 'Dodaj opcję',
  answer: 'Poprawna odpowiedź {number}',
  answers: 'Poprawne odpowiedzi',
  caseSensitive: 'Rozróżniaj wielkość liter',
  explanation: 'Wyjaśnienie po polsku',
  height: 'Wysokość',
  heightPrefix: 'wys.',
  isCorrect: 'Opcja {letter} jest poprawna',
  left: 'Od lewej krawędzi',
  leftPrefix: 'x',
  needsReview: 'Oznacz do sprawdzenia',
  options: 'Opcje, zaznacz poprawną',
  optionText: 'Tekst opcji {letter}',
  position: 'Położenie na stronie',
  remove: 'Usuń pole',
  removeAnswer: 'Usuń odpowiedź {number}',
  removeOption: 'Usuń opcję {letter}',
  title: 'Pole {number}',
  top: 'Od górnej krawędzi',
  topPrefix: 'y',
  type: 'Typ pola',
  width: 'Szerokość',
  widthPrefix: 'szer.',
}

export const fieldTypeNames: Record<FieldType, string> = {
  alternative: 'Zakreślanie słowa',
  choice: 'Wybór a, b, c',
  match: 'Dopasowanie',
  open: 'Odpowiedź własnymi słowami',
  text: 'Luka w tekście',
}

import type { CSBook } from '../../data/books/csBooksData';

export const BOOK_INDEX_LETTERS = [...'#ABCDEFGHIJKLMNOPQRSTUVWXYZ'];
const collator = new Intl.Collator('en', { sensitivity: 'base', numeric: true });

export function groupBooks(books: CSBook[]) {
  const groups = new Map<string, CSBook[]>();
  for (const book of [...books].sort((a, b) => collator.compare(a.title, b.title))) {
    const initial = book.title.trimStart().normalize('NFD').charAt(0).toUpperCase();
    const letter = /^[A-Z]$/.test(initial) ? initial : '#';
    const group = groups.get(letter);
    if (group) group.push(book);
    else groups.set(letter, [book]);
  }
  return groups;
}

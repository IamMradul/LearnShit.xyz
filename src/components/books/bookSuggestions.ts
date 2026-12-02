import type { CSBook } from '../../data/books/csBooksData';

export interface BookSuggestion {
  book: CSBook;
  start: number;
  end: number;
}

const byTitle = new Intl.Collator('en', { sensitivity: 'base' });

// Both the shelf filter and autocomplete use this literal title match.
export function titleMatchIndex(title: string, normalizedQuery: string) {
  return title.toLowerCase().indexOf(normalizedQuery);
}

export function rankBookSuggestions(query: string, books: CSBook[]): BookSuggestion[] {
  const text = query.trim();
  if (!text) return [];

  const needle = text.toLowerCase();
  const matches: (BookSuggestion & { rank: number })[] = [];
  for (const book of books) {
    const first = titleMatchIndex(book.title, needle);
    if (first < 0) continue;

    const title = book.title.toLowerCase();
    let start = first;
    let rank = first === 0 ? 0 : 2;
    for (let i = first; i > 0; i = title.indexOf(needle, i + 1)) {
      if (!/[\p{L}\p{N}]/u.test(title[i - 1])) {
        start = i;
        rank = 1;
        break;
      }
    }
    matches.push({ book, rank, start, end: start + text.length });
  }
  return matches.sort((a, b) => a.rank - b.rank || byTitle.compare(a.book.title, b.book.title)).slice(0, 8);
}

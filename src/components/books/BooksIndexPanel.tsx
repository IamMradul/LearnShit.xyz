import { useEffect, useMemo, useRef } from 'react';
import { X } from 'lucide-react';
import type { CSBook } from '../../data/books/csBooksData';
import { BOOK_INDEX_LETTERS, groupBooks } from './groupBooks';
import './booksIndex.css';

interface Props {
  books: CSBook[];
  emptyMessage: string;
  onSelect: (id: string) => void;
  onClose: () => void;
}

export function BooksIndexPanel({ books, emptyMessage, onSelect, onClose }: Props) {
  const dialog = useRef<HTMLDialogElement>(null);
  const groups = useMemo(() => groupBooks(books), [books]);

  useEffect(() => {
    const panel = dialog.current!;
    panel.showModal();
    return () => panel.close();
  }, []);

  return (
    <dialog className="books-index" ref={dialog} aria-labelledby="books-index-title"
      onCancel={event => { event.preventDefault(); onClose(); }}
      onClick={event => { if (event.target === event.currentTarget) onClose(); }}>
      <div className="books-index-sheet">
        <header>
          <h2 id="books-index-title">Browse all ({books.length})</h2>
          <button type="button" aria-label="Close book list" autoFocus onClick={onClose}><X size={18} /></button>
        </header>
        <div className="books-index-body">
          <div className="books-index-list">
            {!books.length && <p>{emptyMessage}</p>}
            {BOOK_INDEX_LETTERS.map(letter => {
              const group = groups.get(letter);
              return group && (
                <section key={letter}>
                  <h3 id={'book-group-' + letter}>{letter}</h3>
                  {group.map(book => (
                    <button type="button" className="books-index-row" key={book.id} onClick={() => onSelect(book.id)}>
                      <span>{book.title}</span><small>{book.domain}</small>
                    </button>
                  ))}
                </section>
              );
            })}
          </div>
          <nav aria-label="Jump to letter">
            {BOOK_INDEX_LETTERS.map(letter => (
              <button type="button" key={letter} disabled={!groups.has(letter)}
                aria-label={'Jump to ' + letter}
                onClick={() => document.getElementById('book-group-' + letter)?.scrollIntoView({ block: 'start' })}>
                {letter}
              </button>
            ))}
          </nav>
        </div>
      </div>
    </dialog>
  );
}

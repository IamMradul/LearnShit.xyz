import { useLayoutEffect, useRef, type RefObject } from 'react';
import { createPortal } from 'react-dom';
import type { BookSuggestion } from './bookSuggestions';
import './booksSearchSuggestions.css';

export const suggestionsId = 'library-title-suggestions';

export function BooksSearchSuggestions({ suggestions, highlighted, anchor, onSelect, onDismiss }: {
  suggestions: BookSuggestion[];
  highlighted: number;
  anchor: RefObject<HTMLDivElement | null>;
  onSelect: (id: string) => void;
  onDismiss: () => void;
}) {
  const list = useRef<HTMLUListElement>(null);
  useLayoutEffect(() => {
    const menu = list.current!;
    const field = anchor.current!;
    const viewport = window.visualViewport;
    function position() {
      const rect = field.getBoundingClientRect();
      const top = viewport?.offsetTop ?? 0;
      const bottom = top + (viewport?.height ?? window.innerHeight);
      const below = bottom - rect.bottom - 8;
      const above = rect.top - top - 8;
      const flip = below < 100 && above > below;
      menu.style.maxHeight = Math.max(0, Math.min(352, flip ? above : below)) + 'px';
      const left = viewport?.offsetLeft ?? 0;
      const width = Math.min(Math.max(rect.width, 320), (viewport?.width ?? window.innerWidth) - 16);
      menu.style.width = width + 'px';
      menu.style.left = Math.max(left + 8, Math.min(rect.left, left + (viewport?.width ?? window.innerWidth) - width - 8)) + 'px';
      menu.style.top = (flip ? rect.top - menu.offsetHeight - 4 : rect.bottom + 4) + 'px';
    }
    function outside(event: PointerEvent) {
      if (event.target instanceof Node && !field.contains(event.target) && !menu.contains(event.target)) onDismiss();
    }
    position();
    const observer = new ResizeObserver(position);
    observer.observe(field);
    observer.observe(menu);
    document.addEventListener('pointerdown', outside);
    window.addEventListener('scroll', position, true);
    window.addEventListener('resize', position);
    viewport?.addEventListener('resize', position);
    viewport?.addEventListener('scroll', position);
    return () => {
      observer.disconnect();
      document.removeEventListener('pointerdown', outside);
      window.removeEventListener('scroll', position, true);
      window.removeEventListener('resize', position);
      viewport?.removeEventListener('resize', position);
      viewport?.removeEventListener('scroll', position);
    };
  }, [anchor, onDismiss]);

  useLayoutEffect(() => {
    const menu = list.current;
    const row = menu?.children[highlighted] as HTMLElement | undefined;
    if (!menu || !row) return;
    if (row.offsetTop < menu.scrollTop) menu.scrollTop = row.offsetTop;
    else if (row.offsetTop + row.offsetHeight > menu.scrollTop + menu.clientHeight)
      menu.scrollTop = row.offsetTop + row.offsetHeight - menu.clientHeight;
  }, [highlighted]);

  return createPortal(
    <ul ref={list} role="listbox" aria-label="Book title suggestions" id={suggestionsId} className="books-suggestions"
      onPointerDown={event => event.preventDefault()}>
      {suggestions.map(({ book, start, end }, i) => (
        <li role="option" aria-selected={i === highlighted} id={suggestionsId + '-' + book.id}
          key={book.id} onClick={() => onSelect(book.id)}>
          <span>{book.title.slice(0, start)}<strong>{book.title.slice(start, end)}</strong>{book.title.slice(end)}</span>
          <small>{book.domain}</small>
        </li>
      ))}
      {!suggestions.length && <li role="option" aria-selected={false} aria-disabled="true">No books matched</li>}
    </ul>, document.body
  );
}

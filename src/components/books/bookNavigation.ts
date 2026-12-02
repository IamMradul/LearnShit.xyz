// Depth counts only entries created above this visit's shelf. It survives reloads.
type BookEntry = { id: string; depth: number; reader: boolean };

function entry(): BookEntry | undefined {
  const state = window.history.state?.libraryBook as BookEntry | undefined;
  const params = new URLSearchParams(window.location.search);
  return state?.id === params.get('book') && state?.reader === params.has('read') ? state : undefined;
}

function pushBook(id: string, reader: boolean) {
  const url = new URL(window.location.href);
  const depth = (entry()?.depth ?? 0) + 1;
  url.searchParams.set('book', id);
  if (reader) url.searchParams.set('read', '1');
  else url.searchParams.delete('read');
  window.history.pushState({ libraryBook: { id, reader, depth } }, '', url);
}

export function openBook(id: string, reader = false) {
  const current = entry();
  if (current?.id === id && current.reader === reader) return;
  pushBook(id, reader);
  window.dispatchEvent(new Event('popstate'));
}

export function prepareDirectBook() {
  const url = new URL(window.location.href);
  const id = url.searchParams.get('book');
  if (!id || entry()) return;
  const reader = url.searchParams.has('read');
  // Give native Back a shelf entry even when the first page visited is a book.
  url.searchParams.delete('book');
  url.searchParams.delete('read');
  window.history.replaceState(null, '', url);
  pushBook(id, reader);
}

export function leaveBook(toShelf: boolean) {
  prepareDirectBook();
  const current = entry();
  if (current) window.history.go(toShelf ? -current.depth : -1);
}

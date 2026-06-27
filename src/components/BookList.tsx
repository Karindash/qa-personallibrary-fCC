import type { BookSummary } from '../types/library'

type BookListProps = {
  books: BookSummary[]
  loading: boolean
  selectedBookId?: string
  onSelectBook: (bookId: string) => void
}

export function BookList({ books, loading, selectedBookId, onSelectBook }: BookListProps) {
  const visibleBooks = books.slice(0, 15)
  const hiddenBookCount = Math.max(books.length - visibleBooks.length, 0)

  if (loading && books.length === 0) {
    return <p className="empty-state">Loading books...</p>
  }

  if (visibleBooks.length === 0) {
    return <p className="empty-state">No books available yet.</p>
  }

  return (
    <ul className="book-list" id="display">
      {visibleBooks.map((book) => (
        <li key={book._id}>
          <button
            type="button"
            className={book._id === selectedBookId ? 'book-item selected' : 'book-item'}
            onClick={() => onSelectBook(book._id)}
          >
            <span>{book.title}</span>
            <small>{book.commentcount || 0} comments</small>
          </button>
        </li>
      ))}
      {hiddenBookCount > 0 && <li className="more-books">...and {hiddenBookCount} more!</li>}
    </ul>
  )
}

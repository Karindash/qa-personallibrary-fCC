import { useEffect, useState } from 'react'
import { libraryApi } from './api/libraryApi'
import { BookDetailPanel } from './components/BookDetailPanel'
import { BookList } from './components/BookList'
import { NewBookForm } from './components/NewBookForm'
import type { BookDetail, BookSummary, RequestState } from './types/library'
import './App.css'

function App() {
  const [books, setBooks] = useState<BookSummary[]>([])
  const [selectedBook, setSelectedBook] = useState<BookDetail | null>(null)
  const [bookTitle, setBookTitle] = useState('')
  const [comment, setComment] = useState('')
  const [requestState, setRequestState] = useState<RequestState>('idle')
  const [message, setMessage] = useState('')

  const loading = requestState === 'loading'

  async function runRequest<T>(action: () => Promise<T>, successMessage?: string) {
    setRequestState('loading')
    setMessage('')

    try {
      const result = await action()
      setRequestState('success')
      if (successMessage) setMessage(successMessage)
      return result
    } catch (error) {
      setRequestState('error')
      setMessage(error instanceof Error ? error.message : 'Something went wrong.')
      return null
    }
  }

  async function loadBooks() {
    const result = await runRequest(() => libraryApi.getBooks())
    setBooks(Array.isArray(result) ? result : [])
  }

  async function loadBookDetail(bookId: string) {
    const result = await runRequest(() => libraryApi.getBook(bookId))
    if (result) {
      setSelectedBook(result)
      setComment('')
    }
  }

  async function handleCreateBook() {
    const title = bookTitle.trim()
    if (!title) {
      setMessage('Please enter a book title.')
      setRequestState('error')
      return
    }

    const result = await runRequest(() => libraryApi.createBook(title), 'Book submitted.')
    if (result) {
      setBookTitle('')
      await loadBooks()
    }
  }

  async function handleAddComment() {
    if (!selectedBook) return

    const nextComment = comment.trim()
    if (!nextComment) {
      setMessage('Please enter a comment.')
      setRequestState('error')
      return
    }

    const result = await runRequest(
      () => libraryApi.addComment(selectedBook._id, nextComment),
      'Comment submitted.',
    )

    if (result) {
      setSelectedBook(result)
      setComment('')
      await loadBooks()
    }
  }

  async function handleDeleteBook() {
    if (!selectedBook) return

    const result = await runRequest(
      () => libraryApi.deleteBook(selectedBook._id),
      'Book deleted. Refreshing list.',
    )

    if (result !== null) {
      setSelectedBook(null)
      await loadBooks()
    }
  }

  async function handleDeleteAllBooks() {
    const result = await runRequest(() => libraryApi.deleteAllBooks(), 'All books deleted.')
    if (result !== null) {
      setBooks([])
      setSelectedBook(null)
    }
  }

  useEffect(() => {
    void loadBooks()
  }, [])

  return (
    <main className="app-shell">
      <header className="app-header">
        <p className="eyebrow">Personal Library</p>
        <h1>Reading library and notes tracker</h1>
      </header>

      <section className="panel library-panel" aria-labelledby="library-title">
        <div className="section-heading">
          <div>
            <h2 id="library-title">Sample Front-End</h2>
          </div>
          <span className="count-pill">{books.length} books</span>
        </div>

        <NewBookForm
          disabled={loading}
          title={bookTitle}
          onSubmit={handleCreateBook}
          onTitleChange={setBookTitle}
        />

        {message && <p className={requestState === 'error' ? 'status-message error' : 'status-message'}>{message}</p>}

        <div className="library-layout">
          <BookList
            books={books}
            loading={loading}
            selectedBookId={selectedBook?._id}
            onSelectBook={loadBookDetail}
          />
          <BookDetailPanel
            book={selectedBook}
            comment={comment}
            disabled={loading}
            onCommentChange={setComment}
            onAddComment={handleAddComment}
            onDeleteBook={handleDeleteBook}
          />
        </div>

        <button type="button" id="deleteAllBooks" className="danger outline" onClick={handleDeleteAllBooks} disabled={loading}>
          Delete all books...
        </button>
      </section>
    </main>
  )
}

export default App

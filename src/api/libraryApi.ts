import type { BookDetail, BookSummary } from '../types/library'

async function request<T>(path: string, options: RequestInit = {}): Promise<T> {
  const response = await fetch(path, options)
  const contentType = response.headers.get('content-type') ?? ''
  const payload = contentType.includes('application/json')
    ? await response.json()
    : await response.text()

  if (!response.ok) {
    const message = typeof payload === 'string' ? payload : 'Request failed'
    throw new Error(message)
  }

  return payload as T
}

function toFormBody(values: Record<string, string>) {
  return new URLSearchParams(values)
}

export const libraryApi = {
  getBooks() {
    return request<BookSummary[]>('/api/books')
  },

  createBook(title: string) {
    return request<BookSummary>('/api/books', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: toFormBody({ title }),
    })
  },

  getBook(bookId: string) {
    return request<BookDetail>(`/api/books/${encodeURIComponent(bookId)}`)
  },

  addComment(bookId: string, comment: string) {
    return request<BookDetail>(`/api/books/${encodeURIComponent(bookId)}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: toFormBody({ comment }),
    })
  },

  deleteBook(bookId: string) {
    return request<string>(`/api/books/${encodeURIComponent(bookId)}`, {
      method: 'DELETE',
    })
  },

  deleteAllBooks() {
    return request<string>('/api/books', {
      method: 'DELETE',
    })
  },
}

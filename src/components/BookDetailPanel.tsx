import type { FormEvent } from 'react'
import type { BookDetail } from '../types/library'

type BookDetailPanelProps = {
  book: BookDetail | null
  comment: string
  disabled: boolean
  onCommentChange: (comment: string) => void
  onAddComment: () => void
  onDeleteBook: () => void
}

export function BookDetailPanel({
  book,
  comment,
  disabled,
  onCommentChange,
  onAddComment,
  onDeleteBook,
}: BookDetailPanelProps) {
  const comments = book?.comments ?? []

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    onAddComment()
  }

  if (!book) {
    return (
      <section id="bookDetail" className="detail-panel surface-form">
        <p id="detailTitle">Select a book to see its details and comments</p>
      </section>
    )
  }

  return (
    <section id="bookDetail" className="detail-panel surface-form">
      <p id="detailTitle">
        <strong>{book.title}</strong> <span>(id: {book._id})</span>
      </p>

      <ol id="detailComments" className="comment-list">
        {comments.length > 0 ? (
          comments.map((item, index) => <li key={`${item}-${index}`}>{item}</li>)
        ) : (
          <li className="empty-state">No comments yet.</li>
        )}
      </ol>

      <form id="newCommentForm" onSubmit={handleSubmit}>
        <label htmlFor="commentToAdd">New Comment</label>
        <input
          type="text"
          id="commentToAdd"
          name="comment"
          placeholder="New Comment"
          value={comment}
          onChange={(event) => onCommentChange(event.target.value)}
        />
        <div className="button-row">
          <button type="submit" className="addComment" disabled={disabled}>
            Add Comment
          </button>
          <button type="button" className="danger" onClick={onDeleteBook} disabled={disabled}>
            Delete Book
          </button>
        </div>
      </form>
    </section>
  )
}

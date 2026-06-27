import type { FormEvent } from 'react'

export function ApiTestForms() {
  function handleCommentSubmit(event: FormEvent<HTMLFormElement>) {
    const form = event.currentTarget
    const formData = new FormData(form)
    const bookId = String(formData.get('id') ?? '').trim()

    form.action = bookId ? `/api/books/${encodeURIComponent(bookId)}` : '/api/books/'
  }

  return (
    <section className="panel api-panel" aria-labelledby="api-test-title">
      <h2 id="api-test-title">Test API responses</h2>
      <div className="test-form-grid">
        <form action="/api/books" method="post" className="surface-form">
          <h3>Test post to /api/books</h3>
          <label htmlFor="title">Book Title</label>
          <input type="text" id="title" name="title" defaultValue="" />
          <button type="submit">Submit</button>
        </form>

        <form action="/api/books/" method="post" className="surface-form" onSubmit={handleCommentSubmit}>
          <h3>Test post to /api/books/{bookid}</h3>
          <label htmlFor="idinputtest">BookId to comment on</label>
          <input type="text" name="id" id="idinputtest" defaultValue="" />
          <label htmlFor="comment">Comment</label>
          <input type="text" id="comment" name="comment" defaultValue="" />
          <button type="submit">Submit</button>
        </form>
      </div>
    </section>
  )
}

'use strict';

const { useEffect, useMemo, useState } = React;
const h = React.createElement;

const api = {
  async request(path, options = {}) {
    const response = await fetch(path, options);
    const contentType = response.headers.get('content-type') || '';
    const payload = contentType.includes('application/json')
      ? await response.json()
      : await response.text();

    if (!response.ok) {
      throw new Error(typeof payload === 'string' ? payload : 'Request failed');
    }

    return payload;
  },

  getBooks() {
    return this.request('/api/books');
  },

  createBook(title) {
    return this.request('/api/books', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({ title })
    });
  },

  getBook(bookId) {
    return this.request('/api/books/' + encodeURIComponent(bookId));
  },

  addComment(bookId, comment) {
    return this.request('/api/books/' + encodeURIComponent(bookId), {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({ comment })
    });
  },

  deleteBook(bookId) {
    return this.request('/api/books/' + encodeURIComponent(bookId), {
      method: 'DELETE'
    });
  },

  deleteAllBooks() {
    return this.request('/api/books', {
      method: 'DELETE'
    });
  }
};

function LibraryApp() {
  const [books, setBooks] = useState([]);
  const [selectedBook, setSelectedBook] = useState(null);
  const [bookTitle, setBookTitle] = useState('');
  const [comment, setComment] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  const visibleBooks = useMemo(() => books.slice(0, 15), [books]);
  const hiddenBookCount = Math.max(books.length - visibleBooks.length, 0);

  async function runRequest(action, successMessage) {
    setLoading(true);
    setMessage('');

    try {
      const result = await action();
      if (successMessage) setMessage(successMessage);
      return result;
    } catch (error) {
      setMessage(error.message || 'Something went wrong.');
      return null;
    } finally {
      setLoading(false);
    }
  }

  async function loadBooks() {
    const result = await runRequest(() => api.getBooks());
    setBooks(Array.isArray(result) ? result : []);
  }

  async function loadBookDetail(bookId) {
    const result = await runRequest(() => api.getBook(bookId));
    if (result && typeof result === 'object') {
      setSelectedBook(result);
      setComment('');
    }
  }

  async function handleCreateBook(event) {
    event.preventDefault();
    const title = bookTitle.trim();
    if (!title) {
      setMessage('Please enter a book title.');
      return;
    }

    const result = await runRequest(() => api.createBook(title), 'Book submitted.');
    if (result) {
      setBookTitle('');
      await loadBooks();
    }
  }

  async function handleAddComment(event) {
    event.preventDefault();
    if (!selectedBook) return;

    const nextComment = comment.trim();
    if (!nextComment) {
      setMessage('Please enter a comment.');
      return;
    }

    const result = await runRequest(
      () => api.addComment(selectedBook._id, nextComment),
      'Comment submitted.'
    );

    if (result && typeof result === 'object') {
      setSelectedBook(result);
      setComment('');
      await loadBooks();
    }
  }

  async function handleDeleteBook() {
    if (!selectedBook) return;

    const result = await runRequest(
      () => api.deleteBook(selectedBook._id),
      'Book deleted. Refreshing list.'
    );

    if (result !== null) {
      setSelectedBook(null);
      await loadBooks();
    }
  }

  async function handleDeleteAllBooks() {
    const result = await runRequest(api.deleteAllBooks.bind(api), 'All books deleted.');
    if (result !== null) {
      setBooks([]);
      setSelectedBook(null);
    }
  }

  useEffect(() => {
    loadBooks();
  }, []);

  return h(React.Fragment, null,
    h('div', { className: 'section-heading' },
      h('div', null,
        h('h2', null, 'Sample Front-End'),
      ),
      h('span', { className: 'count-pill' }, books.length + ' books')
    ),

    h('form', { id: 'newBookForm', className: 'border form-row', onSubmit: handleCreateBook },
      h('label', { htmlFor: 'bookTitleToAdd' }, 'New Book Title'),
      h('div', { className: 'input-group' },
        h('input', {
          type: 'text',
          id: 'bookTitleToAdd',
          name: 'title',
          placeholder: 'Moby Dick',
          value: bookTitle,
          onChange: (event) => setBookTitle(event.target.value)
        }),
        h('button', { type: 'submit', id: 'newBook', disabled: loading }, 'Submit New Book')
      )
    ),

    message && h('p', { className: 'status-message' }, message),

    h('div', { className: 'library-layout' },
      h('div', { id: 'display', className: 'book-list' },
        loading && !books.length
          ? h('p', { className: 'empty-state' }, 'Loading books...')
          : visibleBooks.length
            ? h('ul', { className: 'listWrapper' },
                visibleBooks.map((book) => h('li', {
                  key: book._id,
                  className: 'bookItem' + (selectedBook && selectedBook._id === book._id ? ' selected' : ''),
                  onClick: () => loadBookDetail(book._id)
                },
                  h('span', null, book.title),
                  h('small', null, (book.commentcount || 0) + ' comments')
                )),
                hiddenBookCount > 0 && h('li', { className: 'more-books' }, '...and ' + hiddenBookCount + ' more!')
              )
            : h('p', { className: 'empty-state' }, 'No books available yet.')
      ),

      h('div', { id: 'bookDetail', className: 'border detail-panel' },
        selectedBook
          ? h(React.Fragment, null,
              h('p', { id: 'detailTitle' },
                h('b', null, selectedBook.title),
                ' (id: ' + selectedBook._id + ')'
              ),
              h('ol', { id: 'detailComments' },
                Array.isArray(selectedBook.comments) && selectedBook.comments.length
                  ? selectedBook.comments.map((item, index) => h('li', { key: index }, item))
                  : h('li', { className: 'empty-state' }, 'No comments yet.')
              ),
              h('form', { id: 'newCommentForm', onSubmit: handleAddComment },
                h('input', {
                  type: 'text',
                  id: 'commentToAdd',
                  name: 'comment',
                  placeholder: 'New Comment',
                  value: comment,
                  onChange: (event) => setComment(event.target.value)
                }),
                h('div', { className: 'button-row' },
                  h('button', { type: 'submit', className: 'addComment', disabled: loading }, 'Add Comment'),
                  h('button', { type: 'button', className: 'deleteBook danger', onClick: handleDeleteBook, disabled: loading }, 'Delete Book')
                )
              )
            )
          : h('p', { id: 'detailTitle' }, "Select a book to see its details and comments")
      )
    ),

    h('button', { id: 'deleteAllBooks', className: 'danger outline', onClick: handleDeleteAllBooks, disabled: loading }, 'Delete all books...')
  );
}

ReactDOM.createRoot(document.getElementById('sampleui')).render(h(LibraryApp));

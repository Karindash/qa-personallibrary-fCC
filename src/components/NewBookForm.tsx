import type { FormEvent } from 'react'

type NewBookFormProps = {
  disabled: boolean
  title: string
  onSubmit: () => void
  onTitleChange: (title: string) => void
}

export function NewBookForm({ disabled, title, onSubmit, onTitleChange }: NewBookFormProps) {
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    onSubmit()
  }

  return (
    <form id="newBookForm" className="surface-form compact-form" onSubmit={handleSubmit}>
      <label htmlFor="bookTitleToAdd">New Book Title</label>
      <div className="input-group">
        <input
          type="text"
          id="bookTitleToAdd"
          name="title"
          placeholder="Moby Dick"
          value={title}
          onChange={(event) => onTitleChange(event.target.value)}
        />
        <button type="submit" id="newBook" disabled={disabled}>
          Submit New Book
        </button>
      </div>
    </form>
  )
}

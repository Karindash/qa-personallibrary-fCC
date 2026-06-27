export type BookSummary = {
  _id: string
  title: string
  commentcount: number
}

export type BookDetail = {
  _id: string
  title: string
  comments: string[]
}

export type RequestState = 'idle' | 'loading' | 'success' | 'error'

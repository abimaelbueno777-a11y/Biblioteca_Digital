import BookCard from './BookCard'

export default function BookGrid({ books, loans, onBorrow }) {
  if (books.length === 0) {
    return <p>Nenhum livro encontrado neste gênero.</p>
  }

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3">
      {books.map(book => (
        <BookCard
          key={book.id}
          book={book}
          loaned={loans.some(loan => loan.id === book.id)}
          onBorrow={onBorrow}
        />
      ))}
    </div>
  )
}
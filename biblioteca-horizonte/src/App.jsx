import { useState } from 'react'
import { books, genres } from './data/books'
import Header from './components/Header'
import FilterBar from './components/FilterBar'
import BookGrid from './components/BookGrid'
import LoanPanel from './components/LoanPanel'

function App() {
  const [activeGenre, setActiveGenre] = useState('Todos')
  const [loans, setLoans] = useState([])

  const visibleBooks = activeGenre === 'Todos'
    ? books
    : books.filter(book => book.genre === activeGenre)

  function borrowBook(book) {
    setLoans(currentLoans =>
      currentLoans.some(loan => loan.id === book.id)
        ? currentLoans
        : [...currentLoans, book]
    )
  }

  function returnBook(id) {
    setLoans(currentLoans => currentLoans.filter(loan => loan.id !== id))
  }

  return (
    <main className="mx-auto max-w-6xl p-6">
      <Header loanCount={loans.length} />

      <section id="catalogo" className="space-y-4">
        <h2 className="text-lg font-semibold">Catálogo</h2>

        <FilterBar
          genres={genres}
          activeGenre={activeGenre}
          onChange={setActiveGenre}
        />

        <BookGrid
          books={visibleBooks}
          loans={loans}
          onBorrow={borrowBook}
        />
      </section>

      <LoanPanel loans={loans} onReturn={returnBook} />
    </main>
  )
}

export default App
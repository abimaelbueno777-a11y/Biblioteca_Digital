import { useState } from 'react'
import { books, genres } from './data/books'
import { eventBus } from './lib/eventBus'
import Header from './components/Header'
import FilterBar from './components/FilterBar'
import BookGrid from './components/BookGrid'
import LoanPanel from './components/LoanPanel'
import ActivityPanel from './components/ActivityPanel'
import ReservationForm from './components/ReservationForm'

function App() {
  const [activeGenre, setActiveGenre] = useState('Todos')
  const [loans, setLoans] = useState([])

  const visibleBooks = activeGenre === 'Todos'
    ? books
    : books.filter(book => book.genre === activeGenre)

  function publishActivity(message) {
    eventBus.emit('activity', {
      id: `${Date.now()}-${Math.random()}`,
      message,
    })
  }

  function handleGenreChange(genre) {
    setActiveGenre(genre)
    publishActivity(`Filtro aplicado: ${genre}`)
  }

  function borrowBook(book) {
    setLoans(currentLoans =>
      currentLoans.some(loan => loan.id === book.id)
        ? currentLoans
        : [...currentLoans, book]
    )
    publishActivity(`Livro emprestado: ${book.title}`)
  }

  function returnBook(id) {
    const returnedBook = loans.find(loan => loan.id === id)
    setLoans(currentLoans => currentLoans.filter(loan => loan.id !== id))

    if (returnedBook) {
      publishActivity(`Livro devolvido: ${returnedBook.title}`)
    }
  }

  function reserve(email) {
    publishActivity(`Reserva enviada para ${email}`)
  }

  return (
    <main className="mx-auto flex min-h-screen max-w-6xl flex-col gap-6 p-6">
      <Header loanCount={loans.length} />

      <section id="catalogo" className="space-y-4">
        <h2 className="text-lg font-semibold">Catálogo</h2>

        <FilterBar
          genres={genres}
          activeGenre={activeGenre}
          onChange={handleGenreChange}
        />

        <BookGrid
          books={visibleBooks}
          loans={loans}
          onBorrow={borrowBook}
        />
      </section>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <LoanPanel loans={loans} onReturn={returnBook} />
        <ActivityPanel />
      </div>

      <ReservationForm onReserve={reserve} />
    </main>
  )
}

export default App
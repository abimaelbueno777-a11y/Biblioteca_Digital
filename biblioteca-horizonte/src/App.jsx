import { useState } from 'react'
import { books, genres } from './data/books'
import { eventBus } from './lib/eventBus'
import Header from './components/Header'
import FilterBar from './components/FilterBar'
import BookGrid from './components/BookGrid'
import LoanPanel from './components/LoanPanel'
import ReservationForm from './components/ReservationForm'
import ActivityPanel from './components/ActivityPanel'
import Footer from './components/Footer'

function App() {
  const [activeGenre, setActiveGenre] = useState('Todos')
  const [loans, setLoans] = useState([])
  const [darkMode, setDarkMode] = useState(true)

  const visibleBooks =
    activeGenre === 'Todos'
      ? books
      : books.filter(book => book.genre === activeGenre)

  function publishActivity(message) {
    eventBus.emit('activity', {
      id: `${Date.now()}-${Math.random()}`,
      message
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

    setLoans(currentLoans =>
      currentLoans.filter(loan => loan.id !== id)
    )

    if (returnedBook) {
      publishActivity(`Livro devolvido: ${returnedBook.title}`)
    }
  }

  function reserve(email) {
    publishActivity(`Reserva enviada para ${email}`)
  }

  return (
    <div className={darkMode ? 'dark min-h-screen' : 'min-h-screen'}>
      <main
        className={[
          'mx-auto flex min-h-screen max-w-6xl flex-col gap-6',
          'bg-background px-4 py-6 text-foreground',
          'dark:bg-[#050505] dark:text-[#f4f2ed]',
          'sm:px-8 sm:py-10'
        ].join(' ')}
      >
        <Header
          loanCount={loans.length}
          darkMode={darkMode}
          onToggleTheme={() => setDarkMode(current => !current)}
        />

        <section id="catalogo" className="space-y-4">
          <div>
            <h2 className="text-lg font-semibold">Catálogo</h2>
            <p className="text-sm text-muted">
              Escolha um gênero para filtrar os livros.
            </p>
          </div>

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
        <Footer />
      </main>
    </div>
  )
}

export default App
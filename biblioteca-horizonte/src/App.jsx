import { useState } from 'react'
import { books, genres } from './data/books'
import Header from './components/Header'
import FilterBar from './components/FilterBar'
import BookGrid from './components/BookGrid'

function App() {
  const [activeGenre, setActiveGenre] = useState('Todos')

  const visibleBooks = activeGenre === 'Todos'
    ? books
    : books.filter(book => book.genre === activeGenre)

  return (
    <main className="mx-auto max-w-6xl p-6">
      <Header />

      <section id="catalogo" className="space-y-4">
        <h2 className="text-lg font-semibold">Catálogo</h2>

        <FilterBar
          genres={genres}
          activeGenre={activeGenre}
          onChange={setActiveGenre}
        />

        <BookGrid books={visibleBooks} />
      </section>
    </main>
  )
}

export default App
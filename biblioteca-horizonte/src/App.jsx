import { books } from './data/books'
import Header from './components/Header'
import BookGrid from './components/BookGrid'

function App() {
  return (
    <main className="mx-auto max-w-6xl p-6">
      <Header />

      <section id="catalogo" className="space-y-4">
        <h2 className="text-lg font-semibold">Catálogo</h2>
        <BookGrid books={books} />
      </section>
    </main>
  )
}

export default App
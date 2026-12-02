import { Button } from './ui/button'
import { Card } from './ui/card'

const genreColors = {
  Romance: 'bg-[#75634a]',
  Fantasia: 'bg-[#58604e]',
  Mistério: 'bg-[#55545a]',
  História: 'bg-[#795d4c]',
  'Ficção científica': 'bg-[#526065]',
}

export default function BookCard({ book, loaned, onBorrow }) {
  const { title, author, genre, pages, available } = book

  return (
    <Card className="group p-4 transition-shadow hover:shadow-md">
      <div
        className={`mx-auto mb-4 flex h-32 w-24 items-center justify-center rounded text-4xl font-bold text-white transition-transform group-hover:scale-105 ${genreColors[genre]}`}
        aria-hidden="true"
      >
        {title.charAt(0)}
      </div>

      <h3 className="font-semibold leading-snug">{title}</h3>
      <p className="mt-1 text-sm text-muted">{author}</p>
      <p className="mt-3 text-xs text-muted">
        {genre} · {pages} páginas
      </p>

      <div className="mt-4">
        <Button
          type="button"
          disabled={!available || loaned}
          onClick={() => onBorrow(book)}
        >
          {loaned ? 'Emprestado' : available ? 'Emprestar' : 'Indisponível'}
        </Button>
      </div>
    </Card>
  )
}
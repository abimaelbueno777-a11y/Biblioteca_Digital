import { Button } from './ui/button'

export default function FilterBar({ genres, activeGenre, onChange }) {
  return (
    <nav
      aria-label="Filtrar livros por gênero"
      className="flex flex-wrap gap-2"
    >
      {genres.map(genre => (
        <Button
          key={genre}
          type="button"
          variant={activeGenre === genre ? 'default' : 'outline'}
          aria-pressed={activeGenre === genre}
          onClick={() => onChange(genre)}
        >
          {genre}
        </Button>
      ))}
    </nav>
  )
}
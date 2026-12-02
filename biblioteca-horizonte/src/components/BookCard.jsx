import { useState } from 'react'
import { Button } from './ui/button'
import { Card } from './ui/card'
import { checkAvailability } from '../lib/utils'
import { eventBus } from '../lib/eventBus'

const genreColors = {
  Romance: 'bg-[#75634a]',
  Fantasia: 'bg-[#58604e]',
  Mistério: 'bg-[#55545a]',
  História: 'bg-[#795d4c]',
  'Ficção científica': 'bg-[#526065]'
}

export default function BookCard({ book, loaned, onBorrow }) {
  const { title, author, genre, pages, available } = book
  const [checking, setChecking] = useState(false)
  const [hasCheckedAvailability, setHasCheckedAvailability] = useState(false)

  async function handleCheck() {
    setChecking(true)
    setHasCheckedAvailability(false)

    const isAvailableNow = available && !loaned
    const result = await checkAvailability(isAvailableNow)

    setHasCheckedAvailability(true)
    setChecking(false)

    eventBus.emit('activity', {
      id: `${Date.now()}-${Math.random()}`,
      message: `Consulta realizada: ${title} — ${
        result
          ? 'disponível no momento da consulta'
          : loaned
            ? 'emprestado nesta sessão no momento da consulta'
            : 'indisponível no momento da consulta'
      }`
    })
  }

  return (
    <Card className="group p-4 transition-shadow hover:shadow-md">
      <div
        className={[
          'mx-auto mb-4 flex h-32 w-24 items-center justify-center',
          'rounded text-4xl font-bold text-white transition-transform',
          'group-hover:scale-105',
          genreColors[genre]
        ].join(' ')}
        aria-hidden="true"
      >
        {title.charAt(0)}
      </div>

      <h3 className="font-semibold leading-snug">{title}</h3>
      <p className="mt-1 text-sm text-muted">{author}</p>
      <p className="mt-3 text-xs text-muted">
        {genre} · {pages} páginas
      </p>

      <div className="mt-4 flex flex-wrap gap-2">
        <Button
          type="button"
          disabled={!available || loaned}
          onClick={() => onBorrow(book)}
        >
          {loaned
            ? 'Emprestado'
            : available
              ? 'Emprestar'
              : 'Indisponível'}
        </Button>

        {available && (
          <Button
            type="button"
            variant="outline"
            disabled={checking}
            onClick={handleCheck}
          >
            {checking ? 'Consultando...' : 'Consultar disponibilidade'}
          </Button>
        )}
      </div>

      {hasCheckedAvailability && available && (
        <p className="mt-3 text-sm" role="status">
          {loaned
            ? 'Este livro já está emprestado nesta sessão.'
            : 'Disponível para empréstimo.'}
        </p>
      )}
    </Card>
  )
}
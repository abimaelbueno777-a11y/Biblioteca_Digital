import { Button } from './ui/button'
import { Card } from './ui/card'

export default function LoanPanel({ loans, onReturn }) {
  return (
    <Card className="p-5">
      <h2 className="mb-4 text-lg font-semibold text-primary">
        Empréstimos ativos
      </h2>

      {loans.length === 0 ? (
        <p className="text-sm text-muted">
          Nenhum livro emprestado.
        </p>
      ) : (
        <ul className="space-y-3">
          {loans.map(({ id, title, author }) => (
            <li
              key={id}
              className="flex flex-wrap items-center justify-between gap-2 border-b border-border pb-3"
            >
              <span>
                <strong>{title}</strong>
                <span className="block text-sm text-muted">
                  {author}
                </span>
              </span>

              <Button
                type="button"
                variant="outline"
                onClick={() => onReturn(id)}
              >
                Devolver
              </Button>
            </li>
          ))}
        </ul>
      )}
    </Card>
  )
}
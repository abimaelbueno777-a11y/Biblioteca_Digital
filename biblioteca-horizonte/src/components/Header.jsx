import { Button } from './ui/button'

export default function Header({ loanCount, darkMode, onToggleTheme }) {
  return (
    <header
      className={[
        'flex flex-wrap items-center justify-between',
        'gap-3 border-b border-border pb-5'
      ].join(' ')}
    >
      <div>
        <h1 className="text-xl font-bold tracking-wide text-primary sm:text-2xl">
          Biblioteca Horizonte
        </h1>
        <p className="hidden text-sm text-muted sm:inline">
          Um lugar para encontrar sua próxima leitura.
        </p>
      </div>

      <div className="flex items-center gap-3">
        <span className="text-sm font-medium">
          {`Empréstimos (${loanCount})`}
        </span>

        <Button
          variant="outline"
          type="button"
          onClick={onToggleTheme}
          aria-label="Alternar tema"
        >
          {darkMode ? 'Tema claro' : 'Tema escuro'}
        </Button>
      </div>
    </header>
  )
}
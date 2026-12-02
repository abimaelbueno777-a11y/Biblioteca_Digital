export default function Header({ loanCount }) {
  return (
    <header className="border-b border-border pb-5">
      <h1 className="text-2xl font-bold text-primary">
        Biblioteca Horizonte
      </h1>
      <p className="text-sm text-muted">
        Um lugar para encontrar sua próxima leitura.
      </p>
      <p className="text-sm text-muted">
        Empréstimos ativos: {loanCount}
      </p>
    </header>
  )
}
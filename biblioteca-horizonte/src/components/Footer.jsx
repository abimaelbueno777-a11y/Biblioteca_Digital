export default function Footer() {
  return (
    <footer
      className={[
        'flex flex-col gap-2 border-t border-border pt-4',
        'text-sm text-muted',
        'sm:flex-row sm:items-center sm:justify-between'
      ].join(' ')}
    >
      <span>Biblioteca Horizonte</span>
      <span>Atendimento: segunda a sexta, 8h às 18h</span>
      <a
        className="hover:text-primary focus-visible:outline-2 focus-visible:outline-primary"
        href="#catalogo"
      >
        Voltar ao catálogo
      </a>
    </footer>
  )
}
import { useState } from 'react'
import { Button } from './ui/button'
import { Input } from './ui/input'
import { Card } from './ui/card'

export default function ReservationForm({ onReserve }) {
  const [email, setEmail] = useState('')
  const [error, setError] = useState('')
  const [confirmation, setConfirmation] = useState('')

  function handleSubmit(event) {
    event.preventDefault()

    const cleanEmail = email.trim()
    const atIndex = cleanEmail.indexOf('@')

    if (atIndex < 1 || cleanEmail.indexOf('.', atIndex) < atIndex + 2) {
      setError('Digite seu e-mail para continuar.')
      setConfirmation('')
      return
    }

    onReserve(cleanEmail)
    setEmail('')
    setError('')
    setConfirmation('Reserva registrada com sucesso.')
  }

  return (
    <Card className="p-5">
      <h2 className="mb-3 text-lg font-semibold text-primary">
        Reserva por e-mail
      </h2>

      <form
        className="flex flex-col gap-3 sm:flex-row"
        onSubmit={handleSubmit}
      >
        <Input
          type="email"
          aria-label="Seu e-mail"
          placeholder="voce@exemplo.com"
          value={email}
          onChange={event => {
            setEmail(event.target.value)
            setError('')
            setConfirmation('')
          }}
          aria-invalid={error !== ''}
        />

        <Button type="submit">Reservar</Button>
      </form>

      {error && (
        <p
          className="mt-2 text-sm text-red-700 dark:text-red-300"
          role="alert"
        >
          {error}
        </p>
      )}

      {confirmation && (
        <p className="mt-2 text-sm" role="status">
          {confirmation}
        </p>
      )}
    </Card>
  )
}
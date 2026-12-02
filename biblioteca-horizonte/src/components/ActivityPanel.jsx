import { useEffect, useState } from 'react'
import { eventBus } from '../lib/eventBus'
import { Card } from './ui/card'

export default function ActivityPanel() {
  const [activities, setActivities] = useState([])

  useEffect(() => {
    const unsubscribe = eventBus.subscribe('activity', activity => {
      setActivities(currentActivities =>
        [activity, ...currentActivities].slice(0, 5)
      )
    })

    return unsubscribe
  }, [])

  return (
    <Card className="p-5">
      <h2 className="mb-4 text-lg font-semibold text-primary">
        Atividade recente
      </h2>

      {activities.length === 0 ? (
        <p className="text-sm text-muted">
          Nenhuma atividade por enquanto.
        </p>
      ) : (
        <ul className="space-y-2">
          {activities.map(activity => (
            <li
              key={activity.id}
              className="border-b border-border pb-2 text-sm"
            >
              {activity.message}
            </li>
          ))}
        </ul>
      )}
    </Card>
  )
}
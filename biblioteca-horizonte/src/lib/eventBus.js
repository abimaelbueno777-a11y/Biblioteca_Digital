const listeners = {}

export const eventBus = {
  subscribe(eventName, callback) {
    if (!listeners[eventName]) {
      listeners[eventName] = []
    }

    listeners[eventName].push(callback)

    return () => {
      listeners[eventName] = listeners[eventName].filter(
        listener => listener !== callback
      )
    }
  },

  emit(eventName, data) {
    if (!listeners[eventName]) {
      return
    }

    listeners[eventName].forEach(callback => callback(data))
  }
}
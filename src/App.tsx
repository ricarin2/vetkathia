import { useEffect } from 'react'

import { initTrafficAttribution } from './lib/trafficAttribution'
import { AppRouter } from './routes/AppRouter'

function App() {
  useEffect(() => {
    initTrafficAttribution()
  }, [])

  return <AppRouter />
}

export default App

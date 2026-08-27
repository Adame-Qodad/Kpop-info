import { StrictMode, useState } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App'
import LoadingScreen from './components/LoadingScreen'
import './styles/index.css'

function Root() {
  const [loading, setLoading] = useState(true)

  return (
    <StrictMode>
      {loading && <LoadingScreen onComplete={() => setLoading(false)} />}
      {!loading && <App />}
    </StrictMode>
  )
}

createRoot(document.getElementById('root')!).render(<Root />)

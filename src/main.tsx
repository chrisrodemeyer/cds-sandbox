import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { CdsProvider } from '@coinbase/cds-web/cds-provider'
import '@coinbase/cds-web/reset.css'
import App from './App.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <CdsProvider>
      <App />
    </CdsProvider>
  </StrictMode>,
)

import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import PosThemeProvider from './providers/pos-theme-provider.tsx'
import { CssBaseline } from '@mui/material'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <PosThemeProvider>
      <CssBaseline/>
       <App />
    </PosThemeProvider>
   
  </StrictMode>,
)

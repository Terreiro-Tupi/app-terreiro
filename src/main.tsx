import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { Toaster } from '@/components/ui/sonner'
import { SessaoProvider } from '@/componentes/SessaoProvider'
import App from './App'
import './index.css'

const queryClient = new QueryClient({ defaultOptions: { queries: { staleTime: 60_000 } } })

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
      <SessaoProvider>
        <BrowserRouter>
          <App />
          <Toaster richColors theme="light" position="top-center" />
        </BrowserRouter>
      </SessaoProvider>
    </QueryClientProvider>
  </StrictMode>,
)

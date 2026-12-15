import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { Toaster } from '@/components/ui/sonner'
import { SessaoProvider } from '@/componentes/SessaoProvider'
import App from './App'
import './index.css'

const queryClient = new QueryClient({ defaultOptions: { queries: { staleTime: 60_000 } } })

// Depois de uma publicação, os arquivos da versão anterior saem do ar. Quem estava com o site aberto
// e entra numa página ainda não baixada recarrega sozinho na versão nova (no máximo uma vez a cada 10 s).
window.addEventListener('vite:preloadError', (evento) => {
  const ultima = Number(sessionStorage.getItem('recarregou-em') ?? 0)
  if (Date.now() - ultima < 10_000) return
  sessionStorage.setItem('recarregou-em', String(Date.now()))
  evento.preventDefault()
  window.location.reload()
})

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
      <SessaoProvider>
        <BrowserRouter>
          <App />
          <Toaster richColors theme="light" position="top-center" offset={76} mobileOffset={{ top: 76 }} />
        </BrowserRouter>
      </SessaoProvider>
    </QueryClientProvider>
  </StrictMode>,
)

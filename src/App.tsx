import { lazy } from 'react'
import { Route, Routes } from 'react-router'
import { RotaProtegida, SoAdmin, SoHierarquia, SoVisitante } from '@/componentes/Guardas'
import Layout from '@/componentes/Layout'
import Entrar from '@/paginas/Entrar'
import Cadastro from '@/paginas/Cadastro'
import EsqueciSenha from '@/paginas/EsqueciSenha'
import NovaSenha from '@/paginas/NovaSenha'
import Consentimento from '@/paginas/Consentimento'
import Aguardando from '@/paginas/Aguardando'
import Privacidade from '@/paginas/Privacidade'
import NaoEncontrada from '@/paginas/NaoEncontrada'
import Membros from '@/paginas/admin/Membros'
import Avisos from '@/paginas/Avisos'
import Acervo from '@/paginas/Acervo'
import Inicio from '@/paginas/Inicio'
import Sobre from '@/paginas/Sobre'
import Lista from '@/paginas/saberes/Lista'

// O calendário (letras do cartaz) e o editor de texto só baixam quando a pessoa abre a página.
const Calendario = lazy(() => import('@/paginas/Calendario'))
const Item = lazy(() => import('@/paginas/saberes/Item'))
const Editar = lazy(() => import('@/paginas/saberes/Editar'))

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        {/* Abertas: visitantes e membros. */}
        <Route index element={<Inicio />} />
        <Route path="sobre" element={<Sobre />} />
        <Route path="calendario" element={<Calendario />} />
        <Route path="saberes" element={<Lista />} />
        <Route path="saberes/:id" element={<Item />} />
        <Route path="acervo" element={<Acervo />} />
        <Route path="privacidade" element={<Privacidade />} />

        {/* Conta. */}
        <Route element={<SoVisitante />}>
          <Route path="entrar" element={<Entrar />} />
          <Route path="cadastro" element={<Cadastro />} />
          <Route path="esqueci-senha" element={<EsqueciSenha />} />
        </Route>
        <Route path="nova-senha" element={<NovaSenha />} />
        <Route path="consentimento" element={<Consentimento />} />
        <Route path="aguardando" element={<Aguardando />} />

        {/* Só membros ativos. */}
        <Route element={<RotaProtegida />}>
          <Route path="avisos" element={<Avisos />} />
          <Route element={<SoHierarquia />}>
            <Route path="saberes/novo" element={<Editar />} />
            <Route path="saberes/:id/editar" element={<Editar />} />
          </Route>
          <Route element={<SoAdmin />}>
            <Route path="membros" element={<Membros />} />
          </Route>
        </Route>
        <Route path="*" element={<NaoEncontrada />} />
      </Route>
    </Routes>
  )
}

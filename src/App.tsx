import { Route, Routes } from 'react-router'
import { RotaProtegida, SoAdmin, SoVisitante } from '@/componentes/Guardas'
import Layout from '@/componentes/Layout'
import Entrar from '@/paginas/Entrar'
import Cadastro from '@/paginas/Cadastro'
import EsqueciSenha from '@/paginas/EsqueciSenha'
import NovaSenha from '@/paginas/NovaSenha'
import Consentimento from '@/paginas/Consentimento'
import Aguardando from '@/paginas/Aguardando'
import Privacidade from '@/paginas/Privacidade'
import EmBreve from '@/paginas/EmBreve'
import NaoEncontrada from '@/paginas/NaoEncontrada'
import Membros from '@/paginas/admin/Membros'

export default function App() {
  return (
    <Routes>
      <Route element={<SoVisitante />}>
        <Route path="/entrar" element={<Entrar />} />
        <Route path="/cadastro" element={<Cadastro />} />
        <Route path="/esqueci-senha" element={<EsqueciSenha />} />
      </Route>
      <Route path="/nova-senha" element={<NovaSenha />} />
      <Route path="/consentimento" element={<Consentimento />} />
      <Route path="/aguardando" element={<Aguardando />} />
      <Route path="/privacidade" element={<Privacidade />} />
      <Route element={<RotaProtegida />}>
        <Route element={<Layout />}>
          {/* Avisos, agenda e acervo chegam na Fase 8; galeria, na Fase 9. */}
          <Route index element={<EmBreve titulo="Avisos" />} />
          <Route path="agenda" element={<EmBreve titulo="Agenda" />} />
          <Route path="acervo" element={<EmBreve titulo="Acervo" />} />
          <Route path="galeria" element={<EmBreve titulo="Galeria" />} />
          <Route element={<SoAdmin />}>
            <Route path="membros" element={<Membros />} />
          </Route>
          <Route path="*" element={<NaoEncontrada />} />
        </Route>
      </Route>
    </Routes>
  )
}

import { CASA } from '@/lib/casa'

const ATUALIZADA_EM = '15 de dezembro de 2026'
const EMAIL = 'privacidade@terreirotupi.com.br'

const escrever = <a href={`mailto:${EMAIL}`}>{EMAIL}</a>

/** Descreve o que o site faz hoje. Ao ligar algo novo que use dados de pessoas (fotos, notificações, login do
 * Google, outro serviço), atualize o texto e a data. Se mudar o uso dos dados, peça também um novo aceite. */
export default function Privacidade() {
  return (
    <article className="moldura py-12 lg:py-16">
      <div className="prose prose-casa lg:prose-lg prose-h1:font-heading prose-h1:text-display-s prose-h1:font-bold prose-h1:tracking-display">
      <h1>Política de Privacidade</h1>
      <p className="text-muted-foreground">Última atualização: {ATUALIZADA_EM}</p>

      <p>Esta página explica quais dados o site guarda, para que servem, quem vê e como pedir para apagar.</p>
      <ul>
        <li>Para ler o site, você não precisa de conta nem informa nada.</li>
        <li>Quem cria conta informa nome, e-mail e senha.</li>
        <li>Não vendemos dados nem enviamos propaganda.</li>
        <li>Para apagar sua conta, basta escrever para {escrever}.</li>
      </ul>

      <h2>Quem cuida dos seus dados</h2>
      <p>
        O {CASA.nome}, na {CASA.endereco}. Para qualquer assunto sobre seus dados, escreva para {escrever}.
      </p>

      <h2>Se você só visita o site</h2>
      <p>
        Não pedimos nenhum dado. Como em qualquer site, o seu navegador envia informações técnicas, como o endereço de
        internet (IP) e o tipo de navegador, aos serviços que mantêm as páginas no ar:
      </p>
      <ul>
        <li>
          <strong>Cloudflare</strong> publica e protege o site. Também conta as visitas, sem usar cookies e sem
          identificar as pessoas.
        </li>
        <li>
          <strong>Supabase</strong> guarda a agenda e os textos que você lê aqui.
        </li>
        <li>
          <strong>Google Maps</strong> mostra o mapa da página principal. O Google recebe esses dados quando a página
          abre e segue a{' '}
          <a href="https://policies.google.com/privacy?hl=pt-BR" target="_blank" rel="noopener noreferrer">
            política de privacidade dele
          </a>
          .
        </li>
      </ul>
      <p>
        Esses dados servem para o site funcionar com segurança, o que a lei chama de legítimo interesse (LGPD, art. 7º,
        IX).
      </p>

      <h2>Se você cria uma conta</h2>
      <p>Guardamos:</p>
      <ul>
        <li>seu nome e seu e-mail;</li>
        <li>sua senha, de forma codificada: ninguém da casa consegue ver;</li>
        <li>a data do cadastro e a do aceite do termo;</li>
        <li>seu cargo no site (Filho, Hierarquia, Pai de santo ou Administrador) e se a conta está ativa;</li>
        <li>os registros de entrada: data, endereço de internet e navegador usado;</li>
        <li>quais textos, eventos e avisos você publicou, se tiver essa permissão.</li>
      </ul>
      <p>
        Usamos esses dados para você entrar na conta, para mostrar o que é dos membros, para saber quem pode publicar e
        para enviar o e-mail de troca de senha quando você pede.
      </p>
      <p>
        Ter uma conta aqui mostra a sua ligação com a Umbanda, e a lei trata a religião como dado sensível. Por isso, só
        guardamos esses dados com o consentimento que você dá no cadastro (LGPD, art. 11, I).
      </p>

      <h2>Fotos</h2>
      <p>
        Hoje o site não mostra fotos de pessoas. O termo do cadastro permite que a casa guarde fotos suas nas giras
        apenas para os membros. Uma foto em que você apareça só será aberta a visitantes se você autorizar antes. Se a
        foto for de um menor de idade, quem autoriza é a mãe, o pai ou o responsável.
      </p>
      <p>Para pedir a retirada de uma foto, escreva para {escrever}.</p>

      <h2>Quem vê os seus dados</h2>
      <ul>
        <li>
          <strong>Visitantes e outros membros</strong> não veem seu nome nem seu e-mail.
        </li>
        <li>
          <strong>Pai de santo e administradores</strong> veem nome, e-mail, cargo, situação da conta e datas, para
          cuidar do cadastro dos membros.
        </li>
      </ul>

      <h2>Onde os dados ficam</h2>
      <ul>
        <li>
          <strong>Supabase:</strong> contas e conteúdo do site, em servidores em São Paulo.
        </li>
        <li>
          <strong>Cloudflare:</strong> páginas do site.
        </li>
        <li>
          <strong>Resend:</strong> envio do e-mail de troca de senha.
        </li>
        <li>
          <strong>Google:</strong> o mapa e a caixa de e-mail que recebe as mensagens enviadas para {escrever}.
        </li>
      </ul>
      <p>
        Alguns desses serviços podem tratar dados fora do Brasil. Não passamos seus dados a mais ninguém, a não ser que a
        lei ou a Justiça obrigue.
      </p>

      <h2>Cookies</h2>
      <p>
        O site não usa cookies de propaganda. Quando você entra na conta, o acesso fica guardado no seu navegador até
        você sair. O mapa do Google pode usar cookies próprios.
      </p>

      <h2>Por quanto tempo</h2>
      <p>
        Guardamos seus dados enquanto a conta existir. Se você pedir a exclusão, apagamos a conta em até 15 dias. Os
        textos, eventos e avisos que você publicou continuam no site, sem ligação com você. Os registros técnicos dos
        serviços são apagados nos prazos de cada um.
      </p>

      <h2>Seus direitos</h2>
      <p>
        Você pode, de graça e a qualquer momento, saber quais dados temos, receber uma cópia, corrigir, apagar e retirar
        o consentimento (LGPD, art. 18). Sem o consentimento, a conta é apagada, mas você continua podendo ler o site
        como visitante.
      </p>
      <p>
        Escreva para {escrever}. Respondemos em até 15 dias. Se não ficar satisfeito com a resposta, você pode procurar a{' '}
        <a href="https://www.gov.br/anpd" target="_blank" rel="noopener noreferrer">
          Agência Nacional de Proteção de Dados (ANPD)
        </a>
        .
      </p>

      <h2>Menores de idade</h2>
      <p>
        Quem tem menos de 18 anos só deve criar conta com autorização da mãe, do pai ou do responsável. Se soubermos de
        uma conta sem essa autorização, ela será apagada.
      </p>

      <h2>Mudanças nesta política</h2>
      <p>
        Quando algo mudar, atualizamos esta página e a data no alto. Se mudar a forma de usar os seus dados, pediremos um
        novo aceite a quem tem conta.
      </p>
      </div>
    </article>
  )
}

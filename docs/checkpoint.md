# Checkpoint do site

Retrato do que está no ar em <https://app.terreirotupi.com.br>, conferido no site e no banco em 21/12/2026.

## Resumo

É o site do Terreiro de Umbanda Filhos de Tupinambá: informativo, em formato de blog e aberto a qualquer visitante, sem login. Quem cria conta entra como Filho e vê também os avisos. A hierarquia e os administradores publicam textos, eventos e avisos pelo próprio site.

| Parte | Situação |
|---|---|
| Páginas abertas, cadastro e login com e-mail e senha | Funcionando |
| Agenda de giras | Funcionando, com dezembro de 2026 preenchido |
| Saberes | Funcionando, com 125 textos abertos a todos |
| Acervo | Só a estrutura: as três partes dizem "Em preparação" |
| Sobre | No ar; a parte "Nossa história" diz "Em preparação" |
| Avisos | Funcionando, sem nenhum aviso publicado |

## Páginas

### Abertas a todos

| Endereço | O que mostra |
|---|---|
| `/` | Página única: primeira tela com o nome da casa, os dias das giras e o selo grande; **Sobre**; agenda de giras do mês; **Últimos textos** e **Como chegar** (mapa) |
| `/calendario` | Título "Calendário" e o cartaz da agenda, com as giras e os dias dos orixás e das linhas |
| `/saberes` | Textos separados por divisão, com um mini menu para ver todas ou só uma |
| `/saberes/:id` | Leitura de um texto |
| `/acervo` | Giras externas, Apostila de pontos e Livros |
| `/privacidade` | Política de Privacidade: quais dados o site guarda, quem vê e como pedir para apagar |

Detalhes que valem para todas:

- **Menu:** Início, Sobre, Calendário, Saberes, Acervo e Login/Cadastro. Início e Sobre deslizam até a parte certa da página principal; os outros abrem páginas próprias.
- **Últimos textos** mostra os três mais novos e só aparece quando há texto publicado.
- **Mapa** aparece só na página principal.
- **Rodapé** verde, igual ao cabeçalho: nome da casa, Instagram e Política de Privacidade.

### Agenda de giras

- Tem o desenho do cartaz mensal da casa e mostra sempre o mês atual. Os meses seguintes aparecem embaixo quando já têm algum evento.
- Os horários de costume ficam no alto das colunas: quarta e sexta às 19:30, sábado às 16:00. Um evento em outro horário mostra a própria hora.
- Em tela estreita (celular), o cartaz vira uma lista com os dias que têm gira, evento ou dia de orixá, e os horários de costume no alto.
- Evento gravado às 00:00 significa "horário não informado".
- Local e descrição do evento, quando existem, aparecem abaixo do cartaz.

Dias escritos em verde na página Calendário, todo ano:

| Orixás | Linhas |
|---|---|
| Oxóssi 20/01 · Iemanjá 02/02 · Ogum 23/04 | Pretos Velhos 13/05 |
| Nanã 26/07 · Obaluaê 16/08 · Xangô 30/09 | Exus 13/06 |
| Iansã 04/12 · Oxum 08/12 · Oxalá 25/12 | Erês 27/09 |

### Saberes

| Divisão | Textos | O que tem |
|---|---|---|
| Amalás | 0 | Aparece como "Em preparação" |
| Orientações | 0 | Aparece como "Em preparação" |
| Banhos | 8 | Como fazer um banho de ervas, banhos dos Orixás, banhos das linhas e cinco banhos prontos: sete ervas, abertura espiritual, clarear a mente, amor e prosperidade |
| Ervas | 82 | A relação da casa, Orixá por Orixá, e uma página para cada uma de 81 ervas, todas com desenho: 41 da relação da casa e 40 de outras fontes da Umbanda, como arruda, canela e louro. Outras 8 estão guardadas como rascunho, no nível 9, até ter desenho: nenhum cargo chega a esse nível, então ninguém as vê no site, nem logado |
| Orações | 7 | Ave Maria, Pai Nosso, Prece de Cáritas, Anjo da Guarda, Ogum (São Jorge) e duas de São Francisco |
| Curimba | 28 | Os pontos da casa, separados por Orixá e por linha, e os da abertura, do passe, do Obi e do fechamento |
| Itãs | 10 | Uma página para cada um dos nove Orixás da casa, com 44 histórias ao todo e o desenho do Orixá, clarinho, atrás do texto, e uma página que explica o que são os itãs. **Em rascunho:** abrem a todos quando a casa conferir e mandar publicar |

Todo texto tem título, resumo e texto corrido, menos os da Curimba, que ficam só com o título. Na lista, os textos com desenho (as ervas e, quando publicados, os Orixás dos itãs) aparecem em grade com o próprio desenho; os outros, numa lista de títulos. Em "Todos", as divisões ainda vazias ficam no fim, numa linha cada. Na leitura, o alto da página mostra o caminho (Saberes › divisão) e, nas ervas, o desenho fica ao lado do texto.

Nos textos de pontos, cada ponto tem um título: o nome da entidade ou, quando o ponto não é de uma entidade, o primeiro verso.

### Conta

| Endereço | O que faz |
|---|---|
| `/entrar` | Entrada com e-mail e senha |
| `/cadastro` | Nome, e-mail, senha (8 caracteres ou mais) e aceite do termo |
| `/esqueci-senha` e `/nova-senha` | Troca de senha por um link enviado por e-mail |
| `/consentimento` | Pede o aceite do termo a quem ainda não aceitou |
| `/aguardando` | Aviso para quem está com o acesso suspenso |

O cadastro entra direto: não pede confirmação de e-mail nem aprovação, e a conta nasce com o cargo Filho.

### Para quem entrou

No lugar de Login/Cadastro aparece o nome da pessoa, com um menu próprio.

| Endereço | Quem abre | O que faz |
|---|---|---|
| `/avisos` | Todos os membros ativos | Lista de avisos, com os fixados no topo |
| `/saberes/novo` e `/saberes/:id/editar` | Hierarquia e administradores | Escrever e editar textos |
| `/membros` | Administradores | Trocar cargo, bloquear e reativar pessoas |

Os botões de criar e editar eventos ficam no próprio cartaz, para quem pode publicar.

## Quem pode o quê

| Cargo | Lê | Cria e edita | Publica textos | Apaga e cuida de membros |
|---|---|---|---|---|
| Visitante | O que está aberto | Não | Não | Não |
| Filho | O aberto, o dos filhos e os avisos | Não | Não | Não |
| Hierarquia | Tudo | Textos (como rascunho), eventos e avisos | Não | Não |
| Pai de santo e Administrador | Tudo | Tudo | Sim | Sim |

- **Textos** têm três alcances: aberto a visitantes, só filhos ou só hierarquia. Em Saberes, a escolha combinada é sempre **"Aberto (visitantes também)"**.
- **Texto publicado** editado pela hierarquia volta a ser rascunho até um administrador publicar de novo.
- **Eventos** podem ser abertos a todos ou só para membros. Eventos e avisos entram no ar assim que são salvos.
- **Conta bloqueada** vê só o que um visitante vê.

Essas regras valem no banco, e não apenas na tela: mesmo um pedido feito por fora do site é recusado.

## Como os textos são escritos

- **A casa manda.** Os documentos da casa valem mais do que qualquer livro ou site. Na dúvida, o texto fica como está no documento.
- **Linguagem simples.** Texto corrido e curto, sem ficha em forma de tabela.
- **Orações:** só se corrige a ortografia. As palavras não mudam.
- **Pontos:** a letra segue o documento da casa daquele momento. Um ponto que faz parte de mais de um texto aparece com a letra completa em cada um, sem "ver em outro lugar". As saudações às entidades ("Salve…", "Laroiê…") não entram, nem na descida, na subida, na abertura ou no fechamento. Na lista da Curimba aparece só o nome, sem resumo embaixo, em todos os textos.
- **Ervas de fora da relação da casa:** vêm de livros e estudos da Umbanda (tabela abaixo) e trazem o Orixá com que costumam ser ligadas. Erva sem nada escrito na Umbanda entra só com a informação da planta. Nada de planetas, deuses de outras religiões ou feitiços.
- **Combinações de ervas:** só entram com fonte confiável e sempre em número ímpar.
- **Fontes:** não aparecem nas ervas nem nos banhos. A tabela abaixo guarda de onde veio cada assunto.
- **Cuidados:** o aviso aparece só nas ervas em que o risco é real.
- **Banho de cabeça:** só com a orientação da casa.
- **Itãs:** só os Orixás da casa como personagens principais (Oxalá, Oxóssi, Ogum, Iemanjá, Xangô, Oxum, Iansã, Nanã e Obaluaê). As histórias são recontadas com palavras nossas, nunca copiadas do livro, e deixam de fora violência sexual e sacrifício de animais. A fonte não aparece no site por enquanto: a casa vai decidir como citar. As histórias não têm imagem: cada página tem só o desenho do seu Orixá atrás do texto, na tinta dos desenhos das ervas.
- **Nomes de pessoas:** só os dos dirigentes.

| Assunto | De onde vem |
|---|---|
| Relação das ervas por Orixá, orações e pontos | Documentos da casa |
| Modo de fazer o banho | Orientação da casa |
| Uso de cada erva | Livro *Ervas e benzimentos*, de Fábio Dantas (Planeta, 2023), e o estudo *As ervas e as plantas no Terreiro do Pai Maneco* |
| Ervas de fora da relação da casa, com o Orixá de cada uma | Os mesmos dois, a cartilha *Ervas: a vida através das folhas*, de Mãe Manu da Oxum (IdeiaSUS, Fiocruz), e o artigo *Plantas utilizadas em rituais afro-brasileiros no Estado do Rio de Janeiro*, de Guedes e outros (*Rodriguésia* 37(63), 1985) |
| Descrição e cuidados de algumas plantas | *Herbologia Mágica*, de Tânia Gori (Alfabeto, 2020), só a parte da planta, sem a parte mágica |
| Banhos prontos | O mesmo livro e *Ervas: a vida através das folhas*, de Mãe Manu da Oxum (IdeiaSUS, Fiocruz) |
| Ervas das linhas | Estudo do Terreiro do Pai Maneco |
| Cuidados na gestação | Material de Gisele Damian Antonio para a Rede Cegonha |
| Desenhos das ervas | Gravuras de uso livre, listadas em [desenhos-das-ervas.md](desenhos-das-ervas.md) |
| Itãs | Livro *Mitologia dos Orixás*, de Reginaldo Prandi (Companhia das Letras, 2001) |
| Desenhos dos Orixás | Imagens enviadas por quem cuida do site, passadas para traço na tinta das ervas |

## Visual

- **Cor:** verde oliva `#4b5a28` no cabeçalho, no rodapé, nos botões e nas marcações. O fundo e os cinzas têm um toque do mesmo verde, no lugar do branco puro.
- **Letras:** Lora nos títulos e Nunito Sans nos textos. O cartaz usa Glacial Indifference e Open Sans.
- **Logo:** selo completo na primeira tela do início, desenho central no cabeçalho e no rodapé, e arco com espadas no ícone da aba.
- **Tecla Tab:** quem navega pelo teclado vê um contorno verde no que está selecionado (branco sobre o verde).
- **Regras:** as cores, letras e medidas ficam em `src/tokens.css`, e as regras do visual em [design.md](../design.md). As primeiras linhas de `src/index.css` registram as decisões do redesenho (Hallmark).

As páginas abertas funcionam no computador e no celular. A parte de quem entrou não tem desenho próprio para telas pequenas.

## Como funciona por dentro

| Peça | O que faz |
|---|---|
| React, Vite, TypeScript, Tailwind e shadcn/ui | O site |
| Supabase (São Paulo) | Banco de dados e login |
| Resend | Envia os e-mails de troca de senha |
| Cloudflare | Publica o site, cuida do domínio e conta as visitas, sem cookies |
| Google Maps | Mapa da página principal, sem chave de acesso |

Todo envio para a `main` no GitHub é publicado sozinho em cerca de dois minutos.

### Banco de dados

Nove tabelas, todas com as regras de acesso (RLS) ligadas.

| Tabela | Guarda | Em uso |
|---|---|---|
| `perfis` | Nome, situação, cargo e data do aceite de cada pessoa | Sim |
| `cargos` | Filho, Hierarquia, Pai de santo e Administrador | Sim |
| `categorias` | As sete divisões de Saberes | Sim |
| `conteudos` | Textos de Saberes | Sim |
| `eventos` | Agenda de giras | Sim |
| `avisos` | Avisos para membros | Sim, ainda vazia |
| `albuns` e `fotos` | Fotos das giras | Não, falta a tela |
| `inscricoes_push` | Notificações | Não, falta a tela |

O visitante sem login só lê `categorias`, `conteudos` e `eventos`, e só o que está aberto.

### Onde fica cada coisa

| Para mudar | Arquivo |
|---|---|
| Dirigentes, endereço, Instagram, horários e ponto do mapa | `src/lib/casa.ts` |
| Resumo e história da casa | `src/paginas/inicio/Sobre.tsx` |
| Primeira tela do início (nome e dias das giras) | `src/paginas/inicio/Inicio.tsx` |
| Dias dos orixás e das linhas | `src/lib/dias.ts` |
| Desenho do cartaz | `src/componentes/CartazDoMes.tsx` |
| Desenhos das ervas | `public/desenhos/` (origem de cada um em [desenhos-das-ervas.md](desenhos-das-ervas.md)) |
| Desenhos dos Orixás | `public/desenhos/orixas/` |
| Partes do Acervo | `src/paginas/Acervo.tsx` |
| Itens do menu | `src/componentes/Cabecalho.tsx` |
| Termo de aceite | `src/componentes/TextoConsentimento.tsx` |
| Política de Privacidade e e-mail de contato | `src/paginas/Privacidade.tsx` |
| Cores, letras e tamanhos | `src/tokens.css` (as regras do visual em `design.md`) |
| Endereços das páginas | `src/App.tsx` |

Cuidados:

- O resumo em `Sobre.tsx` repete dirigentes e endereço por extenso, e a primeira tela em `Inicio.tsx` repete o nome da casa (quebrado em quatro linhas) e os horários. Ao mudar `casa.ts`, mude lá também.
- A Política de Privacidade descreve o que o site faz. Ao ligar algo novo que use dados de pessoas (fotos, notificações, outro serviço), atualize o texto e a data.
- As divisões de Saberes ficam no banco. Para criar ou tirar uma, é preciso uma migração.
- O desenho de uma erva é escolhido no banco, em `conteudos.campos`: `{"desenho": "alecrim"}` mostra `public/desenhos/alecrim.webp`. O formulário de edição não mexe nisso.
- O desenho atrás do texto, como o do Orixá nos itãs, também fica em `conteudos.campos`: `{"fundo": "orixas/ogum"}` mostra `public/desenhos/orixas/ogum.webp`. O formulário de edição não mexe nisso.
- Erva nova criada pelo site fica sem desenho até alguém pôr o arquivo na pasta e o nome no banco.
- O material original da casa e as cópias dos textos ficam nas pastas `CURIMBA TERREIRO/` e `conteudo/`, só no computador de trabalho. Elas não vão para o GitHub, porque o repositório é público.
- Toda mudança na estrutura do banco é um arquivo novo em `supabase/migrations/`, aplicado com `npx supabase db push --remote`. Arquivo já aplicado não se edita.
- Depois de mudar tabelas, gere os tipos de novo: `npx supabase gen types typescript --remote --schema public > src/lib/database.types.ts`.

Para rodar no computador, veja o [README](../README.md).

## O que falta

**Com prazo**

- **Agenda de janeiro:** o banco só tem as giras de dezembro de 2026. A partir de 01/01, a agenda aparece vazia se janeiro não for preenchido.

**Conteúdo da casa**

- História da casa, em Sobre.
- Textos de Amalás e Orientações.
- Fotos e vídeos, apostila de pontos e livros, em Acervo.
- Dias de Caboclos, Boiadeiros e Ciganos, que variam de casa para casa.
- Desenho de 8 ervas que não têm gravura antiga de uso livre: araçá, ipê-amarelo, arnica, macela, picão-preto, espinheira-santa, jurubeba e chapéu-de-couro. Dá para fazer a partir de uma imagem enviada pela casa, como nos Orixás. Enquanto isso, elas ficam como rascunho no nível 9, fora do site para todos, e sem link nas outras páginas. Para voltar: nível 0, publicado, o desenho e os links.

**Perguntas para a casa**

- Quais ervas usar para Nanã, Omolu, Erês, Baianos, Malandros, Marinheiros e Ciganos?
- Que planta é o lírio-da-cachoeira de Xangô? É a única erva da relação ainda sem página.
- A ameixeira de Xangô é a ameixeira-amarela (nêspera)? O texto ficou assim, pelo estudo do Pai Maneco.
- A arnica de Oxum é a arnica-brasileira, de flores amarelas em cacho?
- A erva-cidreira da casa é a melissa, que está desenhada, ou a de arbusto?
- Entram os três banhos do livro com número par de ervas (meditação, estimular a mente e acalmar criança)?
- Estes pontos estão na linha certa: "Orixá chegou", "Foi na beira de um cais", "Dona 7", "Sete Catacumbas" e "O povo queria matar uma mulher"?
- Quando a apostila indica um toque, ele vale também para os pontos seguintes?

**Acertos**

- **Entrar com Google:** o site não oferece. Para oferecer, falta cadastrar no painel do Google o endereço de retorno `https://qartummeuozkeilgkicn.supabase.co/auth/v1/callback`, publicar o app lá e pôr o botão em `src/paginas/Entrar.tsx`.
- **Termo de aceite:** diz que as fotos são "para uso exclusivo dos membros". Precisa mudar antes da primeira foto aberta no Acervo.
- **Cópia de segurança:** existe cópia dos textos, mas ainda não do banco inteiro.
- **Cartões de Saberes:** mostram o emblema da casa. Dá para usar o desenho de cada erva no lugar.
- **Endereço sem `app.`:** `terreirotupi.com.br` e `www` não abrem. Falta o redirecionamento na Cloudflare.

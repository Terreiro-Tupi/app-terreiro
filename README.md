# App do Terreiro Filhos de Tupinambá

Site do Terreiro de Umbanda Filhos de Tupinambá, publicado em <https://app.terreirotupi.com.br>.

Feito com React, Vite, Tailwind CSS e shadcn/ui. Os dados e o login ficam no Supabase; o site é publicado pela Cloudflare.

## Rodar no computador

Precisa do Node.js 24 (a mesma versão do build da Cloudflare, indicada em `.node-version`).

1. `npm install`
2. Copie `.env.example` para `.env.local` e preencha `VITE_SUPABASE_PUBLISHABLE_KEY` com a chave *publishable* do Supabase (está no cofre, no item "Supabase: banco app-terreiro"). O `.env.local` não vai para o GitHub.
3. `npm run dev` e abra <http://localhost:5173>.

## Publicação

Todo envio (`git push`) para a branch `main` é publicado sozinho pela Cloudflare em cerca de um minuto. As variáveis `VITE_SUPABASE_URL` e `VITE_SUPABASE_PUBLISHABLE_KEY` ficam configuradas no build da Cloudflare.

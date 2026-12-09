-- Migração inicial do app do terreiro (guia, Fase 6.2)
--
-- Igual ao guia, com três ajustes decididos na Fase 0 (08/12/2026) e testados
-- num Postgres 16 com os papéis do Supabase simulados:
--   1. Bloco 8: ninguém grava item do acervo acima do próprio nível
--      (linhas "nivel <= private.nivel_usuario()" nas políticas de escrita).
--   2. Bloco 9: dois níveis (1 = filhos; 2 = hierarquia, pai de santo e administrador),
--      com "Filho" como o primeiro cargo (id 1).
--   3. Bloco 9: sete categorias ("Pontos e fundamentos da umbanda" virou duas).
--
-- Depois de aplicada no projeto (npx supabase db push), NUNCA edite este arquivo.
-- Qualquer mudança no banco vira uma migração nova (npx supabase migration new nome).

-- 1. Esquema privado para as funções de permissão (fica fora da API)
create schema if not exists private;
grant usage on schema private to authenticated;

-- 2. Tabelas
create table public.cargos (
  id smallint generated always as identity primary key,
  nome text not null unique,
  nivel smallint not null default 1 check (nivel between 1 and 9),
  pode_publicar boolean not null default false,
  eh_admin boolean not null default false
);

create table public.perfis (
  id uuid primary key references auth.users (id) on delete cascade,
  nome text not null default '',
  email text not null default '',
  status text not null default 'pendente' check (status in ('pendente', 'ativo', 'bloqueado')),
  cargo_id smallint references public.cargos (id),
  consentiu_em timestamptz,
  criado_em timestamptz not null default now()
);

create table public.categorias (
  id smallint generated always as identity primary key,
  nome text not null unique,
  slug text not null unique,
  ordem smallint not null default 0
);

create table public.conteudos (
  id uuid primary key default gen_random_uuid(),
  categoria_id smallint not null references public.categorias (id),
  titulo text not null,
  resumo text,
  corpo jsonb,
  corpo_texto text,
  campos jsonb not null default '{}'::jsonb,
  capa_chave text,
  nivel smallint not null default 1 check (nivel between 1 and 9),
  status text not null default 'rascunho' check (status in ('rascunho', 'publicado')),
  autor_id uuid default auth.uid() references public.perfis (id) on delete set null,
  criado_em timestamptz not null default now(),
  atualizado_em timestamptz not null default now()
);

create table public.eventos (
  id uuid primary key default gen_random_uuid(),
  titulo text not null,
  tipo text not null check (tipo in ('gira', 'gira_externa', 'festa', 'curso', 'trabalho', 'outro')),
  inicio timestamptz not null,
  fim timestamptz,
  local text,
  descricao text,
  criado_por uuid default auth.uid() references public.perfis (id) on delete set null,
  criado_em timestamptz not null default now()
);

create table public.avisos (
  id uuid primary key default gen_random_uuid(),
  titulo text not null,
  corpo text not null,
  fixado boolean not null default false,
  autor_id uuid default auth.uid() references public.perfis (id) on delete set null,
  publicado_em timestamptz not null default now()
);

create table public.albuns (
  id uuid primary key default gen_random_uuid(),
  titulo text not null,
  data date not null,
  evento_id uuid references public.eventos (id) on delete set null,
  criado_por uuid default auth.uid() references public.perfis (id) on delete set null,
  criado_em timestamptz not null default now()
);

create table public.fotos (
  id uuid primary key,
  album_id uuid not null references public.albuns (id) on delete cascade,
  chave_thumb text not null,
  chave_exibicao text not null,
  chave_original text not null,
  nome_arquivo text not null,
  largura int,
  altura int,
  tamanho_original bigint,
  enviado_por uuid default auth.uid() references public.perfis (id) on delete set null,
  criado_em timestamptz not null default now()
);

create table public.inscricoes_push (
  id uuid primary key default gen_random_uuid(),
  usuario_id uuid not null default auth.uid() references public.perfis (id) on delete cascade,
  endpoint text not null unique,
  p256dh text not null,
  auth text not null,
  criado_em timestamptz not null default now()
);

create index on public.perfis (cargo_id);
create index on public.conteudos (categoria_id);
create index on public.conteudos (status, nivel);
create index on public.eventos (inicio);
create index on public.avisos (fixado, publicado_em desc);
create index on public.fotos (album_id);
create index on public.inscricoes_push (usuario_id);

-- 3. Funções de permissão (usadas pelas políticas de RLS)
create function private.usuario_ativo()
returns boolean language sql stable security definer set search_path = '' as $$
  select exists (
    select 1 from public.perfis p
    where p.id = (select auth.uid()) and p.status = 'ativo'
  );
$$;

create function private.nivel_usuario()
returns smallint language sql stable security definer set search_path = '' as $$
  select case
    when not exists (
      select 1 from public.perfis p
      where p.id = (select auth.uid()) and p.status = 'ativo'
    ) then 0
    else coalesce((
      select c.nivel from public.perfis p
      join public.cargos c on c.id = p.cargo_id
      where p.id = (select auth.uid())
    ), 1)
  end::smallint;
$$;

create function private.pode_publicar()
returns boolean language sql stable security definer set search_path = '' as $$
  select exists (
    select 1 from public.perfis p
    join public.cargos c on c.id = p.cargo_id
    where p.id = (select auth.uid()) and p.status = 'ativo'
      and (c.pode_publicar or c.eh_admin)
  );
$$;

create function private.eh_admin()
returns boolean language sql stable security definer set search_path = '' as $$
  select exists (
    select 1 from public.perfis p
    join public.cargos c on c.id = p.cargo_id
    where p.id = (select auth.uid()) and p.status = 'ativo' and c.eh_admin
  );
$$;

-- 4. Perfil criado automaticamente a cada cadastro
create function private.criar_perfil()
returns trigger language plpgsql security definer set search_path = '' as $$
begin
  insert into public.perfis (id, nome, email, consentiu_em)
  values (
    new.id,
    coalesce(new.raw_user_meta_data ->> 'nome', new.raw_user_meta_data ->> 'full_name', ''),
    coalesce(new.email, ''),
    case when new.raw_user_meta_data ->> 'consentiu' = 'sim' then now() end
  );
  return new;
end;
$$;

create trigger ao_criar_usuario
  after insert on auth.users
  for each row execute procedure private.criar_perfil();

-- 5. Data de atualização dos conteúdos
create function private.marcar_atualizacao()
returns trigger language plpgsql set search_path = '' as $$
begin
  new.atualizado_em := now();
  return new;
end;
$$;

create trigger conteudos_atualizado_em
  before update on public.conteudos
  for each row execute procedure private.marcar_atualizacao();

revoke execute on all functions in schema private from public;
grant execute on all functions in schema private to authenticated;

-- 6. Aprovação de membros (só o administrador consegue usar)
create function public.definir_membro(p_usuario uuid, p_status text, p_cargo smallint)
returns void language plpgsql security definer set search_path = '' as $$
begin
  if not private.eh_admin() then
    raise exception 'Apenas o administrador pode alterar membros';
  end if;
  update public.perfis
  set status = p_status, cargo_id = p_cargo
  where id = p_usuario;
end;
$$;

revoke execute on function public.definir_membro(uuid, text, smallint) from public, anon;
grant execute on function public.definir_membro(uuid, text, smallint) to authenticated;

-- 7. Liga o RLS e libera cada tabela para a API de propósito
alter table public.cargos enable row level security;
alter table public.perfis enable row level security;
alter table public.categorias enable row level security;
alter table public.conteudos enable row level security;
alter table public.eventos enable row level security;
alter table public.avisos enable row level security;
alter table public.albuns enable row level security;
alter table public.fotos enable row level security;
alter table public.inscricoes_push enable row level security;

grant select on public.cargos, public.categorias, public.perfis to authenticated;
grant update (nome, consentiu_em) on public.perfis to authenticated;
grant select, insert, update, delete
  on public.conteudos, public.eventos, public.avisos, public.albuns, public.fotos
  to authenticated;
grant select, insert, delete on public.inscricoes_push to authenticated;
grant all on all tables in schema public to service_role;

-- 8. Políticas de acesso
create policy "membros leem cargos" on public.cargos
  for select to authenticated using ((select private.usuario_ativo()));

create policy "membros leem categorias" on public.categorias
  for select to authenticated using ((select private.usuario_ativo()));

create policy "ver o proprio perfil ou todos se admin" on public.perfis
  for select to authenticated
  using (id = (select auth.uid()) or (select private.eh_admin()));

create policy "editar o proprio perfil" on public.perfis
  for update to authenticated
  using (id = (select auth.uid()))
  with check (id = (select auth.uid()));

create policy "ler conteudo do seu nivel" on public.conteudos
  for select to authenticated
  using (
    (select private.usuario_ativo())
    and nivel <= (select private.nivel_usuario())
    and (status = 'publicado' or (select private.pode_publicar()))
  );

-- Ajuste da Fase 0: "nivel <= nivel_usuario()" impede gravar item acima do próprio nível,
-- que ficaria invisível até para o administrador.
create policy "hierarquia cria rascunho, admin publica" on public.conteudos
  for insert to authenticated
  with check (
    (select private.pode_publicar())
    and nivel <= (select private.nivel_usuario())
    and (status = 'rascunho' or (select private.eh_admin()))
  );

create policy "hierarquia edita rascunho, admin publica" on public.conteudos
  for update to authenticated
  using ((select private.pode_publicar()) and nivel <= (select private.nivel_usuario()))
  with check (
    (select private.pode_publicar())
    and nivel <= (select private.nivel_usuario())
    and (status = 'rascunho' or (select private.eh_admin()))
  );

create policy "so admin apaga conteudo" on public.conteudos
  for delete to authenticated using ((select private.eh_admin()));

do $$
declare
  t text;
begin
  foreach t in array array['eventos', 'avisos', 'albuns', 'fotos'] loop
    execute format('create policy "membros leem" on public.%I for select to authenticated using ((select private.usuario_ativo()))', t);
    execute format('create policy "hierarquia cria" on public.%I for insert to authenticated with check ((select private.pode_publicar()))', t);
    execute format('create policy "hierarquia edita" on public.%I for update to authenticated using ((select private.pode_publicar())) with check ((select private.pode_publicar()))', t);
    execute format('create policy "admin apaga" on public.%I for delete to authenticated using ((select private.eh_admin()))', t);
  end loop;
end
$$;

create policy "cada um ve suas inscricoes" on public.inscricoes_push
  for select to authenticated using (usuario_id = (select auth.uid()));

create policy "cada um cria sua inscricao" on public.inscricoes_push
  for insert to authenticated
  with check (usuario_id = (select auth.uid()) and (select private.usuario_ativo()));

create policy "cada um remove sua inscricao" on public.inscricoes_push
  for delete to authenticated using (usuario_id = (select auth.uid()));

-- 9. Dados iniciais (decididos na Fase 0, em 08/12/2026)
--
-- Dois níveis de acesso ao acervo:
--   1 = todos os filhos
--   2 = hierarquia e pai de santo (e o Administrador, que precisa ver tudo para publicar)
--
-- Por que esta ordem: o "Filho" entra primeiro para ficar com id = 1.
-- A tela de Membros (Fase 7.7) usa o id 1 como cargo padrão quando a lista de
-- cargos ainda não carregou. Na ordem original do guia, o id 1 era o "Pai de santo",
-- e um clique em "Aprovar" nesse momento daria a um novo membro poder de administrador.
--
-- Não renomeie 'Filho' nem 'Administrador': o código das Fases 6.4 e 7.7 procura esses nomes.
insert into public.cargos (nome, nivel, pode_publicar, eh_admin) values
  ('Filho',         1, false, false),
  ('Hierarquia',    2, true,  false),
  ('Pai de santo',  2, true,  true),
  ('Administrador', 2, true,  true);

-- Não mude os slugs 'ervas' e 'banhos': as fichas de src/lib/acervo.ts (Fase 8.4) dependem deles.
-- Novas categorias entram depois, cada uma numa migração nova, com a próxima ordem (8, 9, ...).
-- "Pontos e fundamentos da umbanda" do guia virou duas categorias (decisão de 08/12/2026);
-- as duas de pontos ficam lado a lado no filtro.
insert into public.categorias (nome, slug, ordem) values
  ('Itãs',                   'itas',               1),
  ('Ervas',                  'ervas',              2),
  ('Banhos',                 'banhos',             3),
  ('Espiritualidade',        'espiritualidade',    4),
  ('Fundamentos da umbanda', 'fundamentos',        5),
  ('Pontos da umbanda',      'pontos-da-umbanda',  6),
  ('Pontos do terreiro',     'pontos-do-terreiro', 7);

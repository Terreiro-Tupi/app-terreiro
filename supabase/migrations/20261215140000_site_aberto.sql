-- Site aberto (pedido de 15/12/2026): visitantes sem login veem parte do site.
--
-- Nada fica aberto sozinho. Quem publica escolhe, item por item:
--   conteudos: nível 0 = todos, inclusive visitantes; 1 = filhos; 2 = hierarquia.
--   eventos: publico = true aparece para visitantes; false, só para membros.
-- Avisos, fotos, álbuns e perfis continuam só para quem entrou.

alter table public.conteudos drop constraint conteudos_nivel_check;
alter table public.conteudos add constraint conteudos_nivel_check check (nivel between 0 and 9);

alter table public.eventos add column publico boolean not null default false;

-- anon = visitante sem login. Só leitura, e só destas três tabelas.
grant select on public.categorias, public.conteudos, public.eventos to anon;

-- Valem também para quem entrou (authenticated): um membro bloqueado vê o mesmo que um visitante.
create policy "categorias abertas" on public.categorias
  for select to anon, authenticated using (true);

create policy "conteudo aberto" on public.conteudos
  for select to anon, authenticated using (status = 'publicado' and nivel = 0);

create policy "evento aberto" on public.eventos
  for select to anon, authenticated using (publico);

-- Saberes é para todo mundo: o texto já nasce aberto, se ninguém disser outra coisa.
alter table public.conteudos alter column nivel set default 0;

-- As divisões de Saberes. Não havia nenhum texto gravado quando esta troca foi escrita; se houver algum
-- numa divisão que sai, o banco recusa a migração inteira, sem perder nada.
delete from public.categorias
where slug in ('espiritualidade', 'fundamentos', 'pontos-da-umbanda', 'pontos-do-terreiro');
update public.categorias set ordem = 3 where slug = 'banhos';
update public.categorias set ordem = 4 where slug = 'ervas';
update public.categorias set ordem = 7 where slug = 'itas';
insert into public.categorias (nome, slug, ordem) values
  ('Amalás',      'amalas',      1),
  ('Orientações', 'orientacoes', 2),
  ('Orações',     'oracoes',     5),
  ('Curimba',     'curimba',     6);

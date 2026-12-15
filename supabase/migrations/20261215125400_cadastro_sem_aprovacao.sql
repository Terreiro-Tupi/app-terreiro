-- Cadastro sem aprovação (pedido de 15/12/2026)
--
-- Antes: todo cadastro nascia 'pendente' e esperava o administrador aprovar em Membros.
-- Agora: nasce 'ativo', com o cargo Filho (nível 1, sem publicar nada).
-- Continua igual: só o administrador muda cargos e bloqueia pessoas, em Membros.
--
-- Para voltar atrás: migração nova com a função original (sem status e cargo_id no insert).
create or replace function private.criar_perfil()
returns trigger language plpgsql security definer set search_path = '' as $$
begin
  insert into public.perfis (id, nome, email, consentiu_em, status, cargo_id)
  values (
    new.id,
    coalesce(new.raw_user_meta_data ->> 'nome', new.raw_user_meta_data ->> 'full_name', ''),
    coalesce(new.email, ''),
    case when new.raw_user_meta_data ->> 'consentiu' = 'sim' then now() end,
    'ativo',
    (select c.id from public.cargos c where c.nome = 'Filho')
  );
  return new;
end;
$$;

-- Libera quem já estava esperando. Quem está bloqueado continua bloqueado.
update public.perfis
set status = 'ativo',
    cargo_id = coalesce(cargo_id, (select c.id from public.cargos c where c.nome = 'Filho'))
where status = 'pendente';

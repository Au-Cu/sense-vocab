-- Activate together with the corresponding legal.html, never backdate user consent.
begin;
set local lock_timeout = '3s';
alter table public.user_legal_consents
  drop constraint user_legal_consents_pkey,
  add primary key (user_id, consent_type, document_version);
revoke execute on function public.record_my_legal_consents(boolean,boolean,boolean)
  from public, anon, authenticated;

create function public.record_versioned_legal_consents(
  p_document_version text, p_terms_privacy boolean, p_cross_border boolean, p_age_14_or_over boolean
) returns jsonb language plpgsql security definer set search_path = '' as $$
declare
  uid_value uuid := auth.uid();
begin
  if uid_value is null then raise exception 'authentication required' using errcode = '28000'; end if;
  if p_terms_privacy is not true or p_cross_border is not true or p_age_14_or_over is not true then
    raise exception 'explicit consent required' using errcode = '22023';
  end if;
  lock table public.legal_document_versions in share mode;
  if (select count(*) from public.legal_document_versions
      where active and document_version = p_document_version and effective_at <= now()
        and consent_type in ('terms_privacy','cross_border','age_14_or_over')) <> 3 then
    raise exception 'document version mismatch' using errcode = '22023';
  end if;
  insert into public.user_legal_consents(user_id, consent_type, document_version, consented_at)
    select uid_value, consent_type, document_version, clock_timestamp()
    from public.legal_document_versions where active and document_version = p_document_version
      and consent_type in ('terms_privacy','cross_border','age_14_or_over')
    on conflict (user_id, consent_type, document_version) do nothing;
  return public.load_my_legal_consents();
end;
$$;
revoke all on function public.record_versioned_legal_consents(text,boolean,boolean,boolean) from public, anon;
grant execute on function public.record_versioned_legal_consents(text,boolean,boolean,boolean) to authenticated;
lock table public.legal_document_versions in share row exclusive mode;
update public.legal_document_versions set active = false
where active and consent_type in ('terms_privacy', 'cross_border', 'age_14_or_over');
insert into public.legal_document_versions
  (consent_type, document_version, effective_at, document_url, content_sha256, requires_reconsent, active)
values
  ('terms_privacy', '2026-12-28-v1', '2026-12-28T00:00:00+08:00', '/legal.html#terms', 'be721ff170a3d1e4196f3ecdc360a9edf9c51cdc07f32638625c9209ea871d77', true, true),
  ('cross_border', '2026-12-28-v1', '2026-12-28T00:00:00+08:00', '/legal.html#cross-border', 'be721ff170a3d1e4196f3ecdc360a9edf9c51cdc07f32638625c9209ea871d77', true, true),
  ('age_14_or_over', '2026-12-28-v1', '2026-12-28T00:00:00+08:00', '/legal.html#terms', 'be721ff170a3d1e4196f3ecdc360a9edf9c51cdc07f32638625c9209ea871d77', true, true);
commit;

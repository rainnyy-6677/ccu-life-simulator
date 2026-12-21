begin;
create schema if not exists feedback_private;
revoke all on schema feedback_private from public,anon,authenticated;
grant usage on schema feedback_private to service_role;

create table if not exists feedback_private.letters (
  id uuid primary key,
  submitted timestamptz not null default now(),
  category text not null check(category in ('遊戲心得','事件投稿','問題回報','許願池','其他')),
  message text not null check(char_length(btrim(message)) between 1 and 500),
  ending text not null,
  semester integer not null check(semester between 1 and 8),
  stats jsonb not null,
  version text not null,
  status text not null default '未讀' check(status in ('未讀','已讀','待處理','已處理'))
);
create index if not exists letters_time on feedback_private.letters(submitted desc,id);
create table if not exists feedback_private.limits (
  bucket text primary key, expires timestamptz not null, hits integer not null
);
alter table feedback_private.letters enable row level security;
alter table feedback_private.limits enable row level security;
grant select,insert,update,delete on feedback_private.letters,feedback_private.limits to service_role;

create or replace function public.feedback_store(op text, p jsonb) returns jsonb
language plpgsql security invoker set search_path=pg_catalog,feedback_private as $$
declare
  count_now int;
  existing letters%rowtype;
  result jsonb;
begin
  if op='send' then
    -- Serialize the same request across concurrent serverless instances.
    perform pg_advisory_xact_lock(hashtextextended(p->>'id',0));
    select * into existing from letters where id=(p->>'id')::uuid;
    if found then
      if (to_jsonb(existing)-'submitted'-'status') = (p-'bucket'-'duplicate') then
        return '{"saved":true}'::jsonb;
      end if;
      return '{"code":409}'::jsonb;
    end if;
    delete from limits where expires<=now();
    insert into limits values(p->>'bucket',now()+interval '10 minutes',1)
      on conflict(bucket) do update set hits=limits.hits+1 returning hits into count_now;
    if count_now>5 then return '{"code":429}'::jsonb; end if;
    insert into limits values(p->>'duplicate',now()+interval '10 minutes',1)
      on conflict do nothing;
    if not found then return '{"code":409}'::jsonb; end if;
    insert into letters(id,category,message,ending,semester,stats,version)
    values((p->>'id')::uuid,p->>'category',p->>'message',p->>'ending',(p->>'semester')::int,p->'stats',p->>'version');
    return '{"saved":true}'::jsonb;
  elsif op='list' then
    select jsonb_build_object('total',count(*),'unread',count(*) filter(where status='未讀'),
      'items',coalesce((select jsonb_agg(t order by t.submitted desc,t.id desc) from (
        select * from letters where
          (not(p?'category') or category=p->>'category') and
          (not(p?'ending') or ending=p->>'ending') and
          (not(p?'from') or submitted >= (p->>'from')::date::timestamp at time zone 'Asia/Taipei') and
          (not(p?'to') or submitted < ((p->>'to')::date+1)::timestamp at time zone 'Asia/Taipei') and
          (not(p?'before') or (submitted,id)<((p->>'before')::timestamptz,(p->>'id')::uuid))
        order by submitted desc,id desc limit 100
      ) t),'[]'::jsonb)) into result from letters;
    return result;
  elsif op='status' then
    update letters set status=p->>'status' where id=(p->>'id')::uuid;
  elsif op='delete' then
    delete from letters where id=(p->>'id')::uuid;
  else raise exception 'unknown operation';
  end if;
  if not found then return '{"code":404}'::jsonb; end if;
  return '{"ok":true}'::jsonb;
end $$;
revoke all on function public.feedback_store(text,jsonb) from public,anon,authenticated;
grant execute on function public.feedback_store(text,jsonb) to service_role;
commit;

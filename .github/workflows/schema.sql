-- Sylestal Intelligence — storage schema (PostgreSQL / Airo Database)
-- One row per visitor session (= one lead), its conversation turns, and feedback events.

create table if not exists sessions (
  id              uuid primary key,
  created_at      timestamptz not null default now(),
  updated_at      timestamptz not null default now(),
  lead_name       text not null,
  lead_org        text not null,
  lead_email      text not null,
  lead_phone      text not null,
  consent_at      timestamptz not null,           -- DPDP consent timestamp
  landing_page    text,
  utm             jsonb,
  user_agent      text,
  ip              text,
  persona_key     text,                            -- student | ceo | cfo | cio | cto | ciso | dpo | it_manager | procurement | other
  persona_label   text,
  persona_conf    numeric(3,2),
  persona_signals jsonb,
  persona_self    boolean default false,           -- visitor corrected/declared it
  intents         text[] default '{}',             -- data_centre, gpu, dpdp, …
  context         jsonb default '{}',              -- location, scale, timeline, budget, compliance …
  bant            jsonb default '{}',
  lead_score      int default 0,
  enrichment      jsonb,                           -- company profile (Apollo/Lusha + web research)
  emailed         jsonb default '{}',              -- {lead, hot, transcriptTurns}
  docs_index      jsonb default '[]'               -- [{id,name,kind,size,digest}] lightweight copy for prompts
);
create index if not exists sessions_created_idx on sessions (created_at desc);
create index if not exists sessions_score_idx   on sessions (lead_score desc);
create index if not exists sessions_email_idx   on sessions (lower(lead_email));

create table if not exists turns (
  id          text primary key,
  session_id  uuid not null references sessions(id) on delete cascade,
  role        text not null check (role in ('user','assistant')),
  content     text not null,
  meta        jsonb,                                -- mode, sources, questions, solution, providers, rating, revisionOf
  created_at  timestamptz not null default now()
);
create index if not exists turns_session_idx on turns (session_id, created_at);

create table if not exists feedback (
  id          bigserial primary key,
  session_id  uuid not null references sessions(id) on delete cascade,
  message_id  text not null,
  rating      text not null check (rating in ('up','down')),
  reason      text,
  comment     text,
  created_at  timestamptz not null default now()
);

-- Files visitors attach (RFPs, quotes, audit reports, asset lists, diagrams, photos)
create table if not exists documents (
  id             uuid primary key,
  session_id     uuid not null references sessions(id) on delete cascade,   -- erasing a lead erases its files (DPDP)
  turn_id        text references turns(id) on delete set null,              -- the question it was attached to
  name           text not null,
  kind           text not null check (kind in ('image','pdf','text')),
  media_type     text not null,                                             -- image/jpeg, application/pdf, …/spreadsheetml.sheet
  source_type    text,                                                      -- docx | xlsx | pptx | csv | txt …
  size_bytes     int not null,
  sha256         text not null,                                             -- integrity + duplicate detection
  content        bytea,                                                     -- original file (≤ 20 MB). For scale, move to object storage:
  storage_url    text,                                                      --   put the file in R2/S3/GCS and keep only this key/URL
  extracted_text text,                                                      -- text pulled from Word/Excel/PowerPoint/CSV
  digest         text,                                                      -- AI summary: facts, tables, requirements, risks
  created_at     timestamptz not null default now()
);
create index if not exists documents_session_idx on documents (session_id, created_at);
create index if not exists documents_sha_idx     on documents (sha256);

-- Handy view for the sales team
create or replace view lead_board as
select s.created_at, s.lead_name, s.lead_org, s.lead_email, s.lead_phone, s.persona_label, s.intents, s.lead_score,
       s.context ->> 'timeline' as timeline, s.context ->> 'budget' as budget, s.enrichment ->> 'industry' as industry,
       (select count(*) from turns t where t.session_id = s.id and t.role = 'user') as questions,
       (select count(*) from feedback f where f.session_id = s.id and f.rating = 'down') as dislikes,
       (select count(*) from documents d where d.session_id = s.id) as files
from sessions s order by s.created_at desc;

-- DPDP retention: run daily (e.g. keep 12 months)
-- delete from sessions where created_at < now() - interval '12 months';

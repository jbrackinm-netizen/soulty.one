// Creates the council tables if they don't exist yet. Safe to run on every boot:
// it never drops or changes existing tables or rows. Matches src/db/schema.ts.
import type { Client } from '@libsql/client';

export const SCHEMA_SQL = `
  CREATE TABLE IF NOT EXISTS projects (
    id          INTEGER PRIMARY KEY AUTOINCREMENT,
    name        TEXT NOT NULL,
    description TEXT,
    status      TEXT DEFAULT 'planning',
    progress    INTEGER DEFAULT 0,
    created_at  TEXT DEFAULT (CURRENT_TIMESTAMP),
    updated_at  TEXT DEFAULT (CURRENT_TIMESTAMP)
  );
  CREATE INDEX IF NOT EXISTS projects_status_idx ON projects(status);

  CREATE TABLE IF NOT EXISTS documents (
    id          INTEGER PRIMARY KEY AUTOINCREMENT,
    project_id  INTEGER REFERENCES projects(id) ON DELETE CASCADE,
    title       TEXT NOT NULL,
    content     TEXT,
    tags        TEXT,
    created_at  TEXT DEFAULT (CURRENT_TIMESTAMP),
    updated_at  TEXT DEFAULT (CURRENT_TIMESTAMP)
  );
  CREATE INDEX IF NOT EXISTS documents_project_idx ON documents(project_id);

  CREATE TABLE IF NOT EXISTS questions (
    id          INTEGER PRIMARY KEY AUTOINCREMENT,
    project_id  INTEGER REFERENCES projects(id) ON DELETE CASCADE,
    title       TEXT NOT NULL,
    content     TEXT,
    answer      TEXT,
    status      TEXT DEFAULT 'open',
    created_at  TEXT DEFAULT (CURRENT_TIMESTAMP),
    updated_at  TEXT DEFAULT (CURRENT_TIMESTAMP)
  );
  CREATE INDEX IF NOT EXISTS questions_project_idx ON questions(project_id);
  CREATE INDEX IF NOT EXISTS questions_status_idx ON questions(status);

  CREATE TABLE IF NOT EXISTS meetings (
    id          INTEGER PRIMARY KEY AUTOINCREMENT,
    project_id  INTEGER REFERENCES projects(id) ON DELETE CASCADE,
    title       TEXT NOT NULL,
    date        TEXT,
    attendees   TEXT,
    summary     TEXT,
    decisions   TEXT,
    next_steps  TEXT,
    created_at  TEXT DEFAULT (CURRENT_TIMESTAMP),
    updated_at  TEXT DEFAULT (CURRENT_TIMESTAMP)
  );
  CREATE INDEX IF NOT EXISTS meetings_project_idx ON meetings(project_id);
  CREATE INDEX IF NOT EXISTS meetings_date_idx ON meetings(date);

  CREATE TABLE IF NOT EXISTS tasks (
    id          INTEGER PRIMARY KEY AUTOINCREMENT,
    project_id  INTEGER REFERENCES projects(id) ON DELETE CASCADE,
    title       TEXT NOT NULL,
    description TEXT,
    status      TEXT DEFAULT 'todo',
    priority    TEXT DEFAULT 'medium',
    due_date    TEXT,
    created_at  TEXT DEFAULT (CURRENT_TIMESTAMP),
    updated_at  TEXT DEFAULT (CURRENT_TIMESTAMP)
  );
  CREATE INDEX IF NOT EXISTS tasks_project_idx ON tasks(project_id);
  CREATE INDEX IF NOT EXISTS tasks_status_idx ON tasks(status);
`;

export async function ensureSchema(client: Client): Promise<void> {
  await client.executeMultiple(SCHEMA_SQL);
}

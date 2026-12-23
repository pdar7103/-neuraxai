CREATE TABLE IF NOT EXISTS fs_organizations(id TEXT PRIMARY KEY,name TEXT NOT NULL,created_at INTEGER NOT NULL);
CREATE TABLE IF NOT EXISTS fs_accounts(id TEXT PRIMARY KEY,org_id TEXT NOT NULL REFERENCES fs_organizations(id),email TEXT NOT NULL UNIQUE,name TEXT NOT NULL,salt TEXT NOT NULL,password_hash TEXT NOT NULL,role TEXT NOT NULL CHECK(role IN ('admin','agent')),active INTEGER NOT NULL DEFAULT 1,created_at INTEGER NOT NULL);
CREATE TABLE IF NOT EXISTS fs_sessions(token_hash TEXT PRIMARY KEY,user_id TEXT NOT NULL REFERENCES fs_accounts(id),expires INTEGER NOT NULL);
CREATE TABLE IF NOT EXISTS fs_auth_limits(key TEXT PRIMARY KEY,window INTEGER NOT NULL,count INTEGER NOT NULL);


CREATE TABLE IF NOT EXISTS fs_assets(id TEXT PRIMARY KEY,org_id TEXT NOT NULL REFERENCES fs_organizations(id),name TEXT NOT NULL,area TEXT NOT NULL,metric TEXT NOT NULL,threshold REAL NOT NULL,created_at INTEGER NOT NULL);
CREATE TABLE IF NOT EXISTS fs_samples(id TEXT PRIMARY KEY,org_id TEXT NOT NULL REFERENCES fs_organizations(id),asset_id TEXT NOT NULL REFERENCES fs_assets(id),value REAL NOT NULL,breach INTEGER NOT NULL,created_at INTEGER NOT NULL);
CREATE TABLE IF NOT EXISTS fs_alerts(id TEXT PRIMARY KEY,org_id TEXT NOT NULL REFERENCES fs_organizations(id),asset_id TEXT NOT NULL REFERENCES fs_assets(id),sample_id TEXT NOT NULL REFERENCES fs_samples(id),value REAL NOT NULL,threshold REAL NOT NULL,acknowledged INTEGER NOT NULL DEFAULT 0,created_at INTEGER NOT NULL);
CREATE TABLE IF NOT EXISTS fs_tasks(id TEXT PRIMARY KEY,org_id TEXT NOT NULL REFERENCES fs_organizations(id),asset_id TEXT NOT NULL REFERENCES fs_assets(id),title TEXT NOT NULL,due TEXT NOT NULL,state TEXT NOT NULL CHECK(state IN ('Open','In progress','Done')),created_at INTEGER NOT NULL);
CREATE INDEX IF NOT EXISTS fs_assets_org ON fs_assets(org_id);
CREATE INDEX IF NOT EXISTS fs_samples_org_asset ON fs_samples(org_id,asset_id,created_at);
CREATE INDEX IF NOT EXISTS fs_alerts_org ON fs_alerts(org_id,created_at);
CREATE INDEX IF NOT EXISTS fs_tasks_org ON fs_tasks(org_id,state);
CREATE INDEX IF NOT EXISTS fs_session_user ON fs_sessions(user_id);
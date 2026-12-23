CREATE TABLE IF NOT EXISTS organizations(id TEXT PRIMARY KEY,name TEXT NOT NULL,created_at INTEGER NOT NULL);
CREATE TABLE IF NOT EXISTS accounts(id TEXT PRIMARY KEY,org_id TEXT NOT NULL REFERENCES organizations(id),email TEXT NOT NULL UNIQUE,name TEXT NOT NULL,salt TEXT NOT NULL,password_hash TEXT NOT NULL,role TEXT NOT NULL CHECK(role IN ('admin','agent')),active INTEGER NOT NULL DEFAULT 1,created_at INTEGER NOT NULL);
CREATE TABLE IF NOT EXISTS sessions(token_hash TEXT PRIMARY KEY,user_id TEXT NOT NULL REFERENCES accounts(id),expires INTEGER NOT NULL);
CREATE TABLE IF NOT EXISTS auth_limits(key TEXT PRIMARY KEY,window INTEGER NOT NULL,count INTEGER NOT NULL);
CREATE TABLE IF NOT EXISTS deals(id TEXT PRIMARY KEY,org_id TEXT NOT NULL REFERENCES organizations(id),company TEXT NOT NULL,contact TEXT NOT NULL,email TEXT NOT NULL,title TEXT NOT NULL,value_cents INTEGER NOT NULL,stage TEXT NOT NULL,probability INTEGER NOT NULL,owner TEXT,next_date TEXT,created_at INTEGER NOT NULL,updated_at INTEGER NOT NULL);
CREATE TABLE IF NOT EXISTS activities(id TEXT PRIMARY KEY,org_id TEXT NOT NULL REFERENCES organizations(id),deal_id TEXT NOT NULL REFERENCES deals(id),author TEXT NOT NULL,body TEXT NOT NULL,created_at INTEGER NOT NULL);
CREATE INDEX IF NOT EXISTS pi_deals_org ON deals(org_id,updated_at);
CREATE INDEX IF NOT EXISTS pi_activities_org ON activities(org_id,deal_id);
CREATE INDEX IF NOT EXISTS pi_sessions_user ON sessions(user_id);
CREATE TABLE IF NOT EXISTS hb_organizations(id TEXT PRIMARY KEY,name TEXT NOT NULL,created_at INTEGER NOT NULL);
CREATE TABLE IF NOT EXISTS hb_accounts(id TEXT PRIMARY KEY,org_id TEXT NOT NULL REFERENCES hb_organizations(id),email TEXT NOT NULL UNIQUE,name TEXT NOT NULL,salt TEXT NOT NULL,password_hash TEXT NOT NULL,role TEXT NOT NULL CHECK(role IN ('admin','agent')),active INTEGER NOT NULL DEFAULT 1,created_at INTEGER NOT NULL);
CREATE TABLE IF NOT EXISTS hb_sessions(token_hash TEXT PRIMARY KEY,user_id TEXT NOT NULL REFERENCES hb_accounts(id),expires INTEGER NOT NULL);
CREATE TABLE IF NOT EXISTS hb_auth_limits(key TEXT PRIMARY KEY,window INTEGER NOT NULL,count INTEGER NOT NULL);

CREATE TABLE IF NOT EXISTS hb_rooms(id TEXT PRIMARY KEY,org_id TEXT NOT NULL REFERENCES hb_organizations(id),name TEXT NOT NULL,created_at INTEGER NOT NULL);
CREATE TABLE IF NOT EXISTS hb_devices(id TEXT PRIMARY KEY,org_id TEXT NOT NULL REFERENCES hb_organizations(id),room_id TEXT NOT NULL REFERENCES hb_rooms(id),name TEXT NOT NULL,kind TEXT NOT NULL CHECK(kind IN ('light','fan','speaker')),powered INTEGER NOT NULL DEFAULT 0,level INTEGER NOT NULL DEFAULT 50,updated_at INTEGER NOT NULL);
CREATE TABLE IF NOT EXISTS hb_scenes(id TEXT PRIMARY KEY,org_id TEXT NOT NULL REFERENCES hb_organizations(id),name TEXT NOT NULL,room_id TEXT NOT NULL REFERENCES hb_rooms(id),powered INTEGER NOT NULL,level INTEGER NOT NULL);
CREATE TABLE IF NOT EXISTS hb_events(id TEXT PRIMARY KEY,org_id TEXT NOT NULL REFERENCES hb_organizations(id),message TEXT NOT NULL,created_at INTEGER NOT NULL);
CREATE INDEX IF NOT EXISTS hb_room_org ON hb_rooms(org_id);
CREATE INDEX IF NOT EXISTS hb_device_org ON hb_devices(org_id,room_id);
CREATE INDEX IF NOT EXISTS hb_scene_org ON hb_scenes(org_id);
CREATE INDEX IF NOT EXISTS hb_event_org ON hb_events(org_id,created_at);
CREATE INDEX IF NOT EXISTS hb_session_user ON hb_sessions(user_id);

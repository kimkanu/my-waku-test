-- Seed data for local development.
-- The fate `viewer` query resolves the user with id "1" (see src/server/fate.ts).
INSERT INTO users (id, username, display_name, email, bio, avatar_url)
VALUES (
  '1',
  'waku',
  'Waku Explorer',
  'viewer@example.com',
  'Exploring the Waku + Cloudflare + fate stack.',
  NULL
)
ON CONFLICT(id) DO UPDATE SET
  username = excluded.username,
  display_name = excluded.display_name,
  email = excluded.email,
  bio = excluded.bio,
  avatar_url = excluded.avatar_url;

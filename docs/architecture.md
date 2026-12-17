# Platform architecture

## Product surfaces

### Public website
- Homepage and app catalogue.
- Search and category filters.
- Dedicated app detail page with descriptions, media, releases and download actions.
- Public pages must only expose published app/release information.

### Private admin
- Supabase-authenticated administrators and editors.
- App CRUD, draft/publish/archive lifecycle.
- Release upload, metadata, changelog and version history.
- Media library and download analytics.
- Admin routes and mutations must be protected on the server, not merely hidden in the UI.

## Planned data model

### apps
- id (UUID primary key)
- slug (unique)
- name, summary, description, category
- status (draft | published | archived)
- icon_object_key
- featured
- created_at, updated_at, published_at

### app_releases
- id (UUID primary key)
- app_id (foreign key)
- version, version_code, release_notes
- apk_object_key, apk_size_bytes, apk_sha256
- min_android_version
- status (draft | published | superseded)
- created_at, published_at

### app_media
- id (UUID primary key)
- app_id (foreign key)
- object_key, media_type (icon | screenshot)
- alt_text, sort_order

### download_events
- id (UUID primary key)
- app_id, release_id
- created_at, referrer (optional)
- Do not retain raw IP addresses by default.

### admin_profiles
- id (UUID, references auth.users)
- role (admin | editor)
- created_at

## Data and security flow

1. The browser requests public app data through a server-side read path.
2. Supabase Row Level Security limits anonymous reads to published records.
3. Admin mutations require a valid Supabase session and an authorized role, checked server-side.
4. APK uploads use server-issued, short-lived upload permissions to a private R2 bucket.
5. The server validates upload size and file type/signature, reads Android package metadata where practical, calculates SHA-256 and stores release metadata.
6. Download requests are checked against a published release, recorded as a minimal event, then redirected to an appropriately scoped download URL.

## Security requirements

- Never expose Supabase service-role credentials or R2 secret keys in client-side code.
- Do not trust a file extension or browser-supplied MIME type as proof that an upload is a valid APK.
- Apply upload size limits, rate limits and authorization checks.
- Keep APK binaries and secrets out of Git.
- Use least-privilege storage access keys.
- Do not permit public account registration to grant admin privileges.
- Provide a clear notice that users are responsible for reviewing app permissions and installing only software they trust.

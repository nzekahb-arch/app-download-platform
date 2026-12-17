# Service setup and release operations

External services are not connected yet. Complete these steps when moving from the static starter to a managed app platform.

## Supabase

1. Create a Supabase project.
2. Add SQL migrations for apps, releases, media, admin profiles and download events.
3. Enable Row Level Security on every exposed table.
4. Create the initial administrator deliberately. Do not allow public sign-up to assign privileged roles.
5. Add the project URL and anon key to the deployment environment.
6. Keep the service-role key server-only and use it only in trusted server routes/actions.

## Cloudflare R2

1. Create a private bucket for APK binaries and app media.
2. Create a least-privilege access key.
3. Configure short-lived signed upload/download URLs or a controlled server-side upload flow.
4. Validate APK size and file signature server-side; calculate SHA-256 before publishing.
5. Store object keys and checksums in the database. Never commit APK binaries to Git.

## Vercel

1. Import this repository into Vercel.
2. Set the Node.js runtime to 22 or later.
3. Add only the environment variables required by configured integrations.
4. Deploy a preview, test the public pages, and only then promote to production.
5. Set the production site URL for metadata and canonical links.

## Publishing checklist

- Confirm that the app owner has the right to distribute the APK.
- Verify package identity, version, file size and SHA-256.
- Review app description, screenshots and permissions information.
- Publish the app listing and release together.
- Test the download on a real Android device.
- Keep the previous release record for rollback/history.

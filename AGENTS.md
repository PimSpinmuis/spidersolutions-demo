<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

1. Always use a local client for Supabase (src/lib/supabase.ts), never import directly from supabase-js.
2. DO NOT use createClient() from 'supabase-js' in API routes or Server Components.
3. Instead, import `getSupabase` and `getSupabaseAdmin` from src/lib/supabase.
4. Use `getSupabase().auth.api` or the admin client for admin operations.
5. Do not assign client variables to window for security reasons.
6. Never commit or share secret keys.
7. Handle service_role key via getSupabaseAdmin only.
8. Always handle errors properly and use try/catch blocks when needed.
9. Make sure that the env variables are set in the .env.local file. These are:
NEXT_PUBLIC_SUPABASE_URL
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY
SUPABASE_SERVICE_ROLE_KEY
RESEND_API_KEY
MAKE_WEBHOOK_URL
LEAD_RECEIVER_EMAIL
10. All user submissions must be validated properly before being sent to Supabase or Make. This includes validation of email addresses, phone numbers, and any other user inputs. These checks must be done both client-side and server-side.
11. The following environment variables must always be present and correctly set in the .env.local file:

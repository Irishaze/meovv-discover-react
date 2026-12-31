# Meovv Discover

A standalone React implementation of the mobile campus discovery design.

Run `npm ci` and `npm run dev`. Use `npm run build` for the production bundle.

- **hw-3** implements Discover, category search and liking profiles with React state.
- **hw-4** adds client-side routes and a live campus directory at `/students`. Open it from Discover. The directory reads the course users API. Likes survive navigation during the current session.

Discover uses four illustrative profiles with stock portraits. The campus directory uses the names, majors and images returned by the course API.

## Assignment 6
Set the three public configuration values in .env.example before starting Vite. The directory signs in with Supabase and sends the access token to GET /users/profiles. Cards show each student's major and profile bio. Database passwords and service-role keys must stay outside the browser bundle.

## Assignment 7
AuthProvider owns the Supabase session and subscribes to auth changes once. NavBar reads useAuth to display account actions. RequireAuth defers redirects until session initialization finishes and preserves the target path through login. StudentDirectory forwards the session token to the API. Keeping auth separate from view state avoids repeating listeners on each page.
For Firebase Hosting, configure VITE_API_URL to the deployed Render HTTPS origin, plus the public Supabase variables; run npm ci and npm run build, then firebase deploy --only hosting --project YOUR_PROJECT. Add the Firebase site to Supabase Auth's site/redirect URL settings. Hosting rewrites deep links to index.html.

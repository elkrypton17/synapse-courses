# Synapse courses

Static site in `public/`, with one server function, `api/tutor.js`, for the AI tutor.

Deploy: run `npx vercel --prod` in this folder. The tutor uses Vercel AI Gateway through the project's own identity, so there is no API key to add. AI Gateway must be available on the Vercel account.

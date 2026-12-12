# Vincent Michael • Portfolio

Run with Node 24. In the extracted folder run `npm ci` then `npm run dev` and visit http://localhost:3000. Use `npm run build` and `npm start` for production.

## Owner dashboard

Open https://vincentmichael.dev/admin on the production domain. Sign in with the production ADMIN_PASSWORD from the Vercel project. Use a unique, randomly generated password of at least 32 characters. Rotate it in Vercel and redeploy to invalidate existing signed sessions. The cookie expires in one hour. Sign out after use.

The Enquiries tab shows ten messages per page, newest first. Refresh to check for new messages. Click an email address to open a reply in your mail app. No email notification service is configured.

Projects, Profile & skills, and Résumé share a draft. Publish changes applies all pending edits. Drafts are temporary and lost on reload. Use HTTPS project links and upload a PDF up to 4 MB. The original PDF remains in the repository and previous uploads are retained in private storage.

## Storage and development

Use a separate private Blob store for local testing. Put its BLOB_READ_WRITE_TOKEN and a test ADMIN_PASSWORD in .env.local and never commit those values. Use localhost for secure cookies. Enquiries are stored under enquiries/, published content in portfolio/content.json and PDF versions under portfolio/. The public site uses app/content.ts defaults until the first save. Updates to the server code deploy via main on GitHub.

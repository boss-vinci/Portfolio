# Vincent Michael • Portfolio

Run with Node 24. In the extracted folder run `npm ci` then `npm run dev` and visit http://localhost:3000. Use `npm run build` and `npm start` for production.

## Content

Edit the projects array and contact constants in app/page.tsx. Add NEXT_PUBLIC_PORTFOLIO_REPO to the build environment to display the portfolio repository link. Replace public/Vincent-Michael.pdf to refresh the CV. The Three.js knot is drawn in app/FormArt.tsx.

## Enquiries

In the Vercel dashboard open Storage, vincent-enquiries, then the enquiries folder. Each submission is a private JSON file. No notification emails are sent. The API requires BLOB_READ_WRITE_TOKEN supplied by a connected private Vercel Blob store. For local testing use a separate development store and .env.local. Never commit this token.

## Releases

The first deployment uses the Vercel project vincent-michael-portfolio. To automate future deployments connect the repository under Settings → Git in that project. Use the Next.js preset with the repository root as the project directory.

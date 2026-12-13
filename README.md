# Spotcolor website

The English website uses Astro, plain JavaScript, HTML, CSS, and optimized copies of the supplied brand and portfolio artwork.

## Run locally

From this folder, install the locked dependencies and start the development server.

```powershell
npm.cmd ci
npm.cmd run dev
```

`npm.cmd run build` writes the production site to `dist/`. `npm.cmd run preview` serves that build locally. Deploy the contents of `dist/` to the domain's web root, with `404.html` configured as the error page if the host requires it.

## Quote enquiries

The default form opens an editable message in WhatsApp or an email draft. For direct delivery, copy `.env.example` to `.env`, set `PUBLIC_QUOTE_ENDPOINT` to the HTTPS URL of an approved form service, and rebuild. The service needs to accept a multipart POST with `name`, `email`, `phone`, `location`, `service`, and `message`, allow requests from the deployed origin, and send successful submissions to the business inbox. Treat this endpoint as public and keep any secrets on the receiving service. Check a real delivery after configuration.

## Content and artwork

- `src/data/site.js` stores contact details and service content.
- `src/data/work.js` stores the selected portfolio projects and three new blog guides.
- `public/media/` contains the optimized site artwork. The source artwork is in the parent workspace.

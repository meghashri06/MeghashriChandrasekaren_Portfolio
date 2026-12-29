# Certificate Uploads (`public/certificates/`)

Place your verified certificate files (`.jpg`, `.jpeg`, `.png`, `.webp`, or `.pdf`) inside this directory.

## How to connect a certificate file

1. Save your certificate file in `public/certificates/`, for example:
   - `public/certificates/nptel-dbms-silver.pdf`
   - `public/certificates/code-galatta-c.png`
2. Open `src/data/certificates.ts`.
3. Update the matching certificate entry's `image` and/or `file` field:
   - For an image certificate (`.jpg`, `.jpeg`, `.png`, `.webp`):
     ```ts
     image: '/certificates/code-galatta-c.png',
     file: '/certificates/code-galatta-c.png',
     ```
   - For a PDF certificate (with an optional thumbnail image):
     ```ts
     image: '/certificates/nptel-dbms-thumb.png', // optional preview image
     file: '/certificates/nptel-dbms-silver.pdf',
     ```
4. Once `file` is set, the **View Certificate** modal automatically renders the image or PDF, and the **Download Certificate** button becomes active while preserving your original filename.

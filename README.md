# Ark by RENO

Architectural lighting website with product collections, individual product pages, downloadable resources, and product media.

## Explore the project

- Browse the product catalogue in `collection.html` and the `product-*.html` pages.
- Review product interactions in `assets/js/` and the shared site styling in `assets/css/`.
- Find images, videos, 3D models, and product documents in `assets/`.
- View the resource centre, media hub, and representative directory in `resource.html`, `media-hub.html`, and `reps.html`.

## Technology

HTML, CSS, JavaScript, Bootstrap, Swiper, and GLightbox, with PHP contact-form integration. The archive also includes an Express preview server and routing configuration for Apache, Netlify, and Vercel.

## Local preview

From the repository folder, run:

```sh
python3 -m http.server 8000
```

Open http://localhost:8000/index.html. With this static preview, use the `.html` page URLs. Clean URLs require the included hosting rules or an appropriately configured server. PHP forms require PHP hosting and mail configuration.

## Configuration notes

- Configure your own Google Maps API key in `contact.html` and `beamflex.html`; the public copy uses `YOUR_GOOGLE_MAPS_API_KEY` placeholders.
- Configure the receiving address and mail service before using `forms/contact.php`.
- `server.js` requires Express; the supplied archive does not include a package manifest.
- The repository includes roughly 1.9 GB of product media and documents, so cloning can take time.

Existing third-party library and template notices remain with their files.

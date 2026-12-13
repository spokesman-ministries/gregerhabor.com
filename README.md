# Greg Erhabor — static site (HTML + Tailwind CSS)

Plain HTML pages styled with Tailwind utility classes. No WordPress, no PHP, no build step needed to *view* the site — just open `index.html` or upload the folder to any static host.

## Layout
- `index.html`, `biography/`, `research/`, `leadership/`, `coaching/`, `awards/`, `books/…`, `speaking/…` — the pages (same URLs as before)
- `assets/css/styles.css` — compiled Tailwind output (committed, so the site works as-is)
- `assets/js/main.js` — sticky header, mobile menu, scroll-reveal, count-up, scroll-spy
- `assets/js/contact.js` — contact-form validation/submit
- `assets/img`, `assets/fonts` — images and the self-hosted Inter font
- `tailwind.config.js` — design tokens (colours, fonts, breakpoints) · `src/input.css` — base styles + the few custom CSS bits

## Editing styles
```
npm install
npm run dev     # watches the HTML and rebuilds assets/css/styles.css
npm run build   # one-off rebuild
```
Preflight (Tailwind's reset) is intentionally off: the original theme had its own reset and turning it on would shift the design.

## Contact form
The WordPress handler no longer exists. Put a form-backend URL (Formspree, Netlify Forms, Getform…) in the `data-endpoint` attribute of `<form id="greContactForm">` on `index.html`. Until then the form validates and shows "not connected yet".

## Notes
- The hero's "Portfolio — Est. 1957" side label and "Global Role" card were hidden by the old site's Additional CSS; they're still in the HTML with the `hidden` class — delete that class to show them.
- On the home page the "Research" nav link points to `#leadership` (carried over unchanged from the original).

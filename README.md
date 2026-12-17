# farzadrahimi.ir

Personal site of [Farzad Rahimi](https://farzadrahimi.ir/) — programmer, sysadmin, and graphic designer.

سایت شخصی [فرزاد رحیمی](https://farzadrahimi.ir/) — برنامه‌نویس، مدیر سیستم و طراح گرافیک.

## Stack

- Static HTML, CSS, and JavaScript (no build step)
- [Vazirmatn](https://github.com/rastikerdar/vazirmatn) v33 (SIL Open Font License) in `assets/fonts/`
- [tsParticles](https://github.com/tsparticles/tsparticles) 4.6.0 slim (MIT) in `assets/js/tsparticles.slim.bundle.js`
- Apache / LiteSpeed via `.htaccess` on the production host

## Local preview

Open `index.html` in a browser, or serve the folder with any static server. Asset paths are relative, so both work.

## Production host

Upload the whole repository to the document root of `farzadrahimi.ir` (Apache or LiteSpeed with `mod_rewrite` and `mod_headers`). Keep `.htaccess` and `.well-known/security.txt`.

`index.html` loads CSS and JS with a `?v=` query. Apache caches those files for one day, so bump the query in `index.html` whenever `assets/css/main.css` or `assets/js/main.js` changes, then upload `index.html` with them.

GitHub Pages does not apply `.htaccess`. This repo is meant as source; HTTPS redirects and security headers run on the host.

## License

This site is [MIT](LICENSE):

- © 2026 Farzad Rahimi
- © 2016 Nathan Randecker ([Particle](https://github.com/nrandecker/particle) theme this layout is based on)

Other works stay under their own terms — [THIRD_PARTY.md](THIRD_PARTY.md):

- **Vazirmatn** by Saber Rastikerdar — [SIL OFL 1.1](assets/fonts/OFL.txt)
- **tsParticles** by Matteo Bruni — [MIT](assets/js/LICENSE-tsparticles.txt)
- **Font Awesome Free 7.3.1** brand SVGs by Fonticons, Inc. — [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)

Training page design for /training. Open index.html in a browser.

index.html, style.css, page.js: plain HTML, CSS and JavaScript, no build step. Font: Inter.
Section links kept from the current page: #buy-side, #sell-side, #hedge-and-other. New: #reviews.
Dates: edit the <time> tags in each workshop row. Past dates hide themselves, and "Next sessions" fills itself from the rows.
Workshops with no working sign-up page show "Opening soon". Replace that <span> with a Register link when the link is ready.
Videos: assets/ayub-hero.mp4 loops silently in the hero. assets/sell-side-tutorial-first-minute.mp4 is the opening of the full tutorial (11 min 24 s); swap in the hosted full video if wanted.
Colours: read from morsebridge.com and set at the top of style.css.
Logos: white PNGs cut from the "Firms We Trained" graphic. Replace with SVGs from each firm where available.
Reviews and alumni: name, company, role and photo sit in the markup of #reviews and #community. The company is left out where the person lists none.

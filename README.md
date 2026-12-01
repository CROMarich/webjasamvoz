# webjasamvoz

## Pravila portala

- **Svaki dan novi članak.** `node build.js` ispisuje upozorenje ako za neki dan nema članka ili ako zaliha pokriva manje od 30 dana. Nove članke raspoređuje `node schedule.js`.
- **Svaki članak ima vanjsku poveznicu.** Ako je nema u tekstu ni u polju `source`, generator je dodaje prema temi iz `sources.js`. Vlastite poveznice zadaju se poljem `links: Naziv | https://adresa ; Naziv | https://adresa`.
- **Skriveni članci** imaju polje `hidden: true`: stranica ostaje na svojoj adresi, ali ima `noindex`, nema oglasa i ne pojavljuje se nigdje na portalu (naslovnica, rubrike, sitemap, pretraga, poveznice u drugim člancima). Tako su skrivene sve vijesti prepisane s drugih portala.
- **Arhiva** (`content-arhiva/`): članci koji se preklapaju s postojećima ili su šablonski popisi. Ne objavljuju se. Nakon premještanja članaka u arhivu pokrenite `node schedule.js zbij` da raspored ostane bez praznih dana.
- **Ne prepisujemo vijesti drugih portala.** AdSense je portal odbio zbog „low value content”; novi članak vrijedi objaviti samo ako donosi nešto vlastito (iskustvo, izračun, provjereni službeni podatak, fotografiju).
- **Alati** su članci s poljem `tool: true`; prikazuju se na naslovnici i na stranici `alati.html`. Uz svaki službeni iznos mora stajati izvor i datum provjere.

# webjasamvoz

## Pravila portala

- **Svaki dan novi članak.** `node build.js` ispisuje upozorenje ako za neki dan nema članka ili ako zaliha pokriva manje od 30 dana. Nove članke raspoređuje `node schedule.js`.
- **Svaki članak ima vanjsku poveznicu.** Ako je nema u tekstu ni u polju `source`, generator je dodaje prema temi iz `sources.js`. Vlastite poveznice zadaju se poljem `links: Naziv | https://adresa ; Naziv | https://adresa`.
- **Alati** su članci s poljem `tool: true`; prikazuju se na naslovnici i na stranici `alati.html`. Uz svaki službeni iznos mora stajati izvor i datum provjere.

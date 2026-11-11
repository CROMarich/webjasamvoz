// Svaki članak mora imati barem jednu vanjsku poveznicu na mjesto gdje čitatelj može provjeriti podatke.
// Članak je može imati u tekstu, u polju "source" (vijesti) ili u polju "links":
//   links: Naziv | https://adresa ; Drugi naziv | https://adresa
// Ako nema ništa od toga, ovdje se prema temi biraju službene stranice i ispisuju na kraju članka.
// Adrese u popisu provjerene su 11. 11. 2026.; pri dodavanju nove provjerite da se stranica otvara.

const S = {
  carina: ['Carinska uprava: posebni porez na motorna vozila i uvoz', 'https://carina.gov.hr/'],
  cvh: ['Centar za vozila Hrvatske: tehnički pregled, registracija i provjera vozila', 'https://www.cvh.hr/'],
  mup: ['MUP: vozačke dozvole, registracija vozila i sigurnost prometa', 'https://mup.gov.hr/'],
  hak: ['Hrvatski autoklub (HAK)', 'https://www.hak.hr/'],
  hakceste: ['HAK: stanje na cestama', 'https://www.hak.hr/info/stanje-na-cestama/'],
  hakispiti: ['HAK: vozački ispiti', 'https://www.hak.hr/vozacki-ispiti/'],
  fzoeu: ['Fond za zaštitu okoliša i energetsku učinkovitost (FZOEU)', 'https://www.fzoeu.hr/'],
  hac: ['Hrvatske autoceste (HAC): cestarina i ENC', 'https://www.hac.hr/'],
  euroncap: ['Euro NCAP: ocjene sigurnosti automobila', 'https://www.euroncap.com/'],
  greenncap: ['Green NCAP: mjerenja potrošnje i emisija', 'https://www.greenncap.com/'],
  porezna: ['Porezna uprava', 'https://porezna-uprava.gov.hr/'],
  huo: ['Hrvatski ured za osiguranje', 'https://huo.hr/hr/'],
  hanfa: ['HANFA: nadzor osiguranja, leasinga i financijskih usluga', 'https://www.hanfa.hr/'],
  azop: ['Agencija za zaštitu osobnih podataka (AZOP)', 'https://azop.hr/'],
  elen: ['HEP ELEN: javne punionice za električna vozila', 'https://elen.hep.hr/'],
  hera: ['HERA: Hrvatska energetska regulatorna agencija', 'https://www.hera.hr/hr/html/index.html'],
  ecroad: ['Europska komisija: sigurnost cestovnog prometa', 'https://road-safety.transport.ec.europa.eu/index_en'],
  zspc: ['Zakon o sigurnosti prometa na cestama (pročišćeni tekst)', 'https://www.zakon.hr/z/78/zakon-o-sigurnosti-prometa-na-cestama'],
  zoop: ['Zakon o obveznim osiguranjima u prometu (pročišćeni tekst)', 'https://www.zakon.hr/z/370/zakon-o-obveznim-osiguranjima-u-prometu'],
  youreurope: ['Vaša Europa: vozila u EU (kupnja, registracija, porezi)', 'https://europa.eu/youreurope/citizens/vehicles/index_hr.htm'],
  eafo: ['Europski opservatorij za alternativna goriva', 'https://alternative-fuels-observatory.ec.europa.eu/'],
  eprel: ['EPREL: europska baza oznaka za gume', 'https://eprel.ec.europa.eu/screen/product/tyres'],
  safetygate: ['Safety Gate: europska upozorenja o opasnim proizvodima', 'https://ec.europa.eu/safety-gate-alerts/screen/webReport'],
  gorivo: ['Cijene goriva na postajama u Hrvatskoj (mzoe-gor.hr)', 'https://www.mzoe-gor.hr/'],
  biciklisti: ['Sindikat biciklista', 'https://sindikatbiciklista.hr/'],
  hzjz: ['Hrvatski zavod za javno zdravstvo', 'https://www.hzjz.hr/'],
  tehnika: ['Hrvatska tehnička enciklopedija: automobil', 'https://tehnika.lzmk.hr/automobil/'],
  enciklopedija: ['Hrvatska enciklopedija: automobil', 'https://www.enciklopedija.hr/clanak/automobil'],
  fia: ['FIA: Međunarodna automobilistička federacija', 'https://www.fia.com/'],
  toyota: ['Toyota Europe', 'https://www.toyota-europe.com/'],
  honda: ['Honda: povijest modela', 'https://global.honda/en/heritage/'],
  hyundai: ['Hyundai Motor Company', 'https://www.hyundai.com/worldwide/en'],
  kia: ['Kia Corporation', 'https://worldwide.kia.com/en'],
  renault: ['Renault Group', 'https://www.renaultgroup.com/en/'],
  jlr: ['JLR: arhiva za medije (Land Rover, Range Rover)', 'https://media.jlr.com/'],
};

// Prvo pravilo koje odgovara ima prednost; uzimaju se najviše tri poveznice.
const RULES = [
  [/ppmv|uvoz|coc-|zoll|izvozn|homolog|potvrda-proizvodaca/, ['carina', 'cvh', 'youreurope']],
  [/poticaj/, ['fzoeu']],
  [/prijepis|prijenos-vlasnistva|kupoprodaj/, ['mup', 'cvh', 'porezna']],
  [/registracij|tehnick|tablic|prometn|knjizic|sasij|vin-/, ['cvh', 'mup']],
  [/osiguranj|kasko|bonus|malus|izvjesce-o-nesreci|steta|stetu/, ['huo', 'hanfa', 'zoop']],
  [/autoskol|ispit|poligon|kandidat|vozack/, ['hakispiti', 'mup', 'zspc']],
  [/cestarin|enc-|autocest|crolibertas|vinjet/, ['hac', 'hakceste']],
  [/romobil|bicikl|kacig/, ['zspc', 'mup', 'biciklisti']],
  [/kamer|gps|pracenj|sniman/, ['azop', 'zspc']],
  [/kazn|alkohol|prekrsaj|policij|zakon|propis|semafor|raskriz|kruzni|prednost|pjesa|pretjecanj|parkiranj|pokazivac|brzin/, ['zspc', 'mup', 'ecroad']],
  [/zracni-jastuk|isofix|sjedalic|djec|djet|novorod|pojas|sigurnos|kocenje-u-nuzdi|tempomat|asistent/, ['euroncap', 'ecroad', 'mup']],
  [/gum[aei]-|gume|guma|felg|pneumat/, ['eprel', 'cvh', 'hak']],
  [/elektricn|punjenj|punjac|wallbox|hibrid|domet|bateri/, ['fzoeu', 'elen', 'eafo']],
  [/goriv|potrosnj|benzin|dizel|plin|lpg|adblue/, ['gorivo', 'greenncap', 'hak']],
  [/rabljen|kilometraz|prodati|prodaj|kupnj|kupiti|pregovar|prevar|probnu-voznju/, ['cvh', 'euroncap', 'mup']],
  [/nesrec|sudar|nezgod|prva-pomoc|pomoc-na-cesti|stao-na/, ['hak', 'mup', 'huo']],
  [/zim|snijeg|lanc|magl|kis[aei]|led-|poledic|guzv|putovanj/, ['hakceste', 'zspc', 'ecroad']],
  [/kredit|leasing|financ/, ['hanfa']],
  [/umor|lijek|zdravlj|vid-/, ['hzjz', 'zspc']],
  [/toyota/, ['toyota']], [/honda/, ['honda']], [/hyundai/, ['hyundai']], [/kia-|-kia/, ['kia']],
  [/renault/, ['renault']], [/land-rover|range-rover|defender/, ['jlr']], [/utrk|formul|reli|rally/, ['fia']],
];

const FALLBACK = {
  'Vijesti': ['hak', 'mup'],
  'Električna vozila': ['fzoeu', 'eafo', 'elen'],
  'Autoškola': ['hakispiti', 'mup', 'zspc'],
  'Vožnja': ['zspc', 'hakceste', 'ecroad'],
  'Održavanje': ['cvh', 'hak'],
  'Kupnja i prodaja': ['cvh', 'euroncap', 'huo'],
  'Uvoz i dokumenti': ['carina', 'cvh', 'mup'],
  'Oprema': ['safetygate', 'hak', 'zspc'],
  'Bicikli': ['zspc', 'biciklisti', 'mup'],
  'Zanimljivosti': ['tehnika', 'enciklopedija'],
};

function linksFor(post) {
  if (post.links) {
    return post.links.split(';').map(s => s.split('|').map(x => x.trim())).filter(l => /^https?:\/\//.test(l[1] || ''));
  }
  const keys = [];
  const add = list => { for (const k of list) if (!keys.includes(k) && keys.length < 3) keys.push(k); };
  for (const [re, list] of RULES) if (re.test(post.slug)) add(list);
  if (keys.length < 2) add(FALLBACK[post.category] || []);
  return keys.map(k => S[k]);
}

module.exports = { linksFor };

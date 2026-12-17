// Названия стран на узбекском (латиница). Браузеры часто не знают узбекских
// названий и показывают их на языке системы (например, по-русски), поэтому
// держим свой список. Страны, которых здесь нет, показываются по-английски.
const UZ = {
  AE: 'BAA',
  AF: 'Afg‘oniston',
  AM: 'Armaniston',
  AT: 'Avstriya',
  AU: 'Avstraliya',
  AZ: 'Ozarbayjon',
  BE: 'Belgiya',
  BG: 'Bolgariya',
  BR: 'Braziliya',
  BY: 'Belarus',
  CA: 'Kanada',
  CH: 'Shveytsariya',
  CN: 'Xitoy',
  CZ: 'Chexiya',
  DE: 'Germaniya',
  DK: 'Daniya',
  EE: 'Estoniya',
  EG: 'Misr',
  ES: 'Ispaniya',
  FI: 'Finlyandiya',
  FR: 'Fransiya',
  GB: 'Buyuk Britaniya',
  GE: 'Gruziya',
  GR: 'Gretsiya',
  HR: 'Xorvatiya',
  HU: 'Vengriya',
  IE: 'Irlandiya',
  IL: 'Isroil',
  IN: 'Hindiston',
  IR: 'Eron',
  IT: 'Italiya',
  JP: 'Yaponiya',
  KG: 'Qirg‘iziston',
  KR: 'Janubiy Koreya',
  KZ: 'Qozog‘iston',
  LT: 'Litva',
  LV: 'Latviya',
  MN: 'Mo‘g‘uliston',
  NL: 'Niderlandiya',
  NO: 'Norvegiya',
  NZ: 'Yangi Zelandiya',
  OM: 'Ummon',
  PK: 'Pokiston',
  PL: 'Polsha',
  PT: 'Portugaliya',
  RO: 'Ruminiya',
  RS: 'Serbiya',
  RU: 'Rossiya',
  SA: 'Saudiya Arabistoni',
  SE: 'Shvetsiya',
  SK: 'Slovakiya',
  TJ: 'Tojikiston',
  TM: 'Turkmaniston',
  TR: 'Turkiya',
  UA: 'Ukraina',
  US: 'AQSh',
  ZA: 'Janubiy Afrika',
};

let english = null;

export function countryName(code, language) {
  if (language !== 'en' && UZ[code]) return UZ[code];
  try {
    english = english || new Intl.DisplayNames(['en'], { type: 'region' });
    return english.of(code) || code;
  } catch (err) {
    return code;
  }
}

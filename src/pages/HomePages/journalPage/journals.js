import anthropologicalJournalCover from '@/public/images/journal/uzbek-anthropological-journal-cover.jpg';
import materialCultureCover from '@/public/images/journal/material-culture-cover.jpg';

const REFERENCE_MATERIALS = {
  uz: [
    'Mualliflar uchun qoidalar',
    'Taqrizlash (retsenziyalash) tartibi',
    'Nashriyot etikasi qoidalari',
    'Plagiatga qarshi siyosat',
    'Maqola andozasi (shablon fayl)',
  ],
  en: [
    'Guidelines for authors',
    'Peer-review procedure',
    'Publication ethics policy',
    'Anti-plagiarism policy',
    'Article template file',
  ],
};

const ACADEMICIAN = { uz: 'O‘z FA akademigi', en: 'Academician UzAS' };
const DSC_PROF = { uz: 'DSc, Prof.', en: 'DSc, Prof.' };
const DSC = { uz: 'DSc', en: 'DSc' };
const PHD = { uz: 'PhD', en: 'PhD' };

// Порядок людей — как в списке, который дал институт. Имена на обоих языках одинаковые.
const MATERIAL_CULTURE_BOARD = {
  chief: { name: 'Farhod MAQSUD', degree: DSC_PROF },
  members: [
    { name: 'Ahmadali ASQAROV', degree: ACADEMICIAN },
    { name: 'Boqijon MATBOBOYEV', degree: DSC_PROF },
    { name: 'Abdulhamid ANARBAYEV', degree: DSC_PROF },
    { name: 'Abdisabur RAIMKULOV', degree: DSC_PROF },
    { name: 'Rustam SULAYMONOV', degree: DSC_PROF },
    { name: 'G‘aybulla BOBOYOROV', degree: DSC_PROF },
    { name: 'Temir SHIRINOV', degree: DSC_PROF },
    { name: 'Baxtiyor BABADJANOV', degree: DSC_PROF },
    { name: 'Dilorom ALIMOVA', degree: DSC_PROF },
    { name: 'Feruza SHAMUKARAMOVA', degree: DSC },
    { name: 'Oksana PUGOVKINA', degree: DSC },
    { name: 'Saida ILYASOVA', degree: PHD },
    { name: 'Shuhrat ADILOV', degree: PHD },
    { name: 'Gennadiy BOGOMOLOV', degree: PHD },
    { name: 'Durdona MURODOVA', degree: PHD },
    { name: 'Sergey BARATOV', degree: PHD },
    { name: 'Amiriddin BERDIMURODOV', degree: PHD },
    { name: 'Muxtorqul PARDAYEV', degree: PHD },
    { name: 'Zafar RAXMANOV', degree: PHD },
    { name: 'Jamoliddin MIRZAAHMEDOV', degree: PHD },
    { name: 'Jamshid ADILOV', degree: PHD },
    { name: 'Mo‘minxon SAIDOV', degree: PHD },
    { name: 'Raxmonali MURODALIYEV', degree: PHD },
    { name: 'Akmal MUXAMMADIYEV', degree: PHD },
    { name: 'Baxtiyor ALIMJONOV', degree: PHD },
    { name: 'Malika TO‘XTAYEVA', degree: PHD },
    { name: 'Azizbek TURSUNMETOV', degree: PHD },
    { name: 'Eldar ASANOV', degree: PHD },
    { name: 'Behzod ISABEKOV', degree: PHD },
    { name: 'Azamat ZAKIROV', degree: PHD },
    // В списке института степень не указана.
    { name: 'Yelena GORDEYEVA' },
    { name: 'Lyudmila PAK', degree: PHD },
    { name: 'Ulug‘bek ARTIKOV', degree: PHD },
    { name: 'Ilyas YANBUXTIN', degree: PHD },
    { name: 'Sherbek OMONOV', degree: PHD },
    { name: 'Ollabergan ASKAROV', degree: PHD },
  ],
};

// Журналы института. У каждого своя страница (path — её адрес, такой же в
// меню, SiteMapeData.json); обе страницы показывает JournalPage.
export const JOURNALS = {
  // TODO: имитационный (заглушечный) текст — заменить на реальные данные, когда будут готовы.
  anthropological: {
    path: '/uzbek-anthropological-journal',
    title: { uz: 'Uzbek Anthropological Journal', en: 'Uzbek Anthropological Journal' },
    image: anthropologicalJournalCover,
    issn: '0000-0000',
    since: '2026',
    periodicity: { uz: 'Yiliga 2 marta', en: '2 issues per year' },
    description: {
      uz: 'Jurnal fizik antropologiya, etnologiya va madaniy meros muammolari bilan shug‘ullanuvchi olimlar uchun mo‘ljallangan. Nashr 2026-yilda O‘zbekiston Respublikasi Fanlar akademiyasi Antropologiya institutida tashkil etilgan. Jurnalda Markaziy Osiyo xalqlarining antropologik tarkibi, demografik jarayonlar va etnogenez masalalariga bag‘ishlangan original tadqiqotlar, sharhlar va arxiv materiallari chop etiladi.',
      en: 'The journal is intended for scholars working on physical anthropology, ethnology and cultural heritage. It was established in 2026 at the Institute of Anthropology of the Academy of Sciences of the Republic of Uzbekistan. It publishes original research, reviews and archival materials devoted to the anthropological composition, demographic processes and issues of ethnogenesis of the peoples of Central Asia.',
    },
    indexes: {
      uz: ['OAK ilmiy nashrlar roʻyxati', 'Milliy iqtibos indeksi', 'CentralAsia Research Base'],
      en: ['National list of peer-reviewed journals', 'National citation index', 'CentralAsia Research Base'],
    },
    link: 'https://journal.anthropology.uz',
    linkLabel: { uz: 'Jurnal sahifasiga oʻtish', en: 'Go to journal page' },
    reference: REFERENCE_MATERIALS,
  },
  materialCulture: {
    path: '/history-of-material-culture-of-uzbekistan',
    title: { uz: 'O‘zbekiston moddiy madaniyati tarixi', en: 'The History of Material Culture of Uzbekistan' },
    image: materialCultureCover,
    issn: '0000-0000',
    since: '1959',
    periodicity: { uz: 'Yiliga 1 marta', en: '1 issue per year' },
    description: {
      uz: 'Jurnal O‘zbekiston va butun Markaziy Osiyo hududidagi arxeologik qazishmalar, moddiy madaniyat topilmalari va tarixiy-madaniy meros obyektlarini ilmiy o‘rganishga bag‘ishlangan. 1959-yildan buyon nashr etilib kelinadi va mintaqadagi qadimiy va o‘rta asrlar davri yodgorliklariga oid dala tadqiqotlari natijalarini, shuningdek xalqaro ekspeditsiyalar hisobotlarini e’lon qiladi.',
      en: 'The journal is dedicated to the scholarly study of archaeological excavations, material culture finds and historical-cultural heritage sites across Uzbekistan and wider Central Asia. Published since 1959, it presents field research results on ancient and medieval monuments in the region, as well as reports from international expeditions.',
    },
    indexes: {
      uz: ['OAK ilmiy nashrlar roʻyxati', 'Milliy iqtibos indeksi', 'Eurasian Archaeology Index'],
      en: ['National list of peer-reviewed journals', 'National citation index', 'Eurasian Archaeology Index'],
    },
    editorialBoard: MATERIAL_CULTURE_BOARD,
    // Реальные данные — выпуски журнала, загруженные админом и хранящиеся в R2.
    archiveApiPath: '/api/publications-pages/uzbekistan-history-of-material-culture/list',
    reference: REFERENCE_MATERIALS,
  },
};

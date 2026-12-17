// Группы списка ORCID (люди ведутся в админке, раздел ORCID). Ключи и порядок —
// те же, что в orcidRoute на бэкенде и на странице админки. Нужны страницам
// ORCID и Raqamli boshqaruv.
export const ORCID_GROUPS = [
    { key: 'administration', title: { uz: 'Boshqaruv', en: 'Administration' } },
    { key: 'geoanthropology-department', title: { uz: "Geoantropologiya bo'limi", en: 'Geoanthropology Department' } },
    { key: 'archaeological-anthropology-department', title: { uz: "Arxeologik antropologiya bo'limi", en: 'Archaeological Anthropology Department' } },
    { key: 'historical-anthropology-department', title: { uz: "Tarixiy antropologiya bo'limi", en: 'Historical Anthropology Department' } },
    { key: 'socio-cultural-anthropology-department', title: { uz: "Ijtimoiy-madaniy antropologiya bo'limi", en: 'Socio-Cultural Anthropology Department' } },
    { key: 'archaeological-geophysics-department', title: { uz: "Arxeologik geofizika bo'limi", en: 'Archaeological Geophysics Department' } },
];

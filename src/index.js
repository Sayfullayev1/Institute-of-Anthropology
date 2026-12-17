import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';

import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import DashboardLayout from './layouts/dashboardLayout/DashboardLayout';

import { HelmetProvider } from 'react-helmet-async';
import { LanguageProvider } from './context/LanguageContext';




import ScrollToTop from './components/scrollToTop/ScrollToTop';
import DefaultSeo from './components/defaultSeo/DefaultSeo';


/* Other Pages */
import NotFoundPage from './pages/OtherPages/notFoundPage/NotFoundPage';
import SearchPage from './pages/OtherPages/searchPage/SearchPage';





/* Home Page*/
import HomeRouteGuard from './components/homeRouteGuard/HomeRouteGuard';
import MissionPage from './pages/HomePages/missionPage/MissionPage';
import AdministrationPage from './pages/HomePages/administrationPage/AdministrationPage'
import AdministrationDetailPage from './pages/HomePages/administrationDetailPage/AdministrationDetailPage';
import JournalPage from './pages/HomePages/journalPage/JournalPage';
import { JOURNALS } from './pages/HomePages/journalPage/journals';
import JournalIssueDetailPage from './pages/HomePages/journalIssueDetailPage/JournalIssueDetailPage';
import ContactsPage from './pages/HomePages/contactsPage/ContactsPage';

  /* News Pages*/
  import NewsPage from './pages/NewsPages/newsPage/NewsPage';
  import NewsDetailPage from './pages/NewsPages/newsDetailPage/NewsDetailPage';
  import { POST_SECTIONS } from './pages/NewsPages/postSections';

  /* Departments Pages*/
  // Все 5 реальных отделов теперь на общей дженерик-системе (DepartmentDetailPage) —
  // в админке для всех уже ведут контент (Nomi/Tavsif как минимум).
  import DepartmentDetailPage from './pages/HomePages/departmentDetailPage/DepartmentDetailPage';
  import StaffDetailPage from './pages/HomePages/staffDetailPage/StaffDetailPage';

/* Research Page*/
import ArticlesPage from './pages/ResearchPages/articlesPage/ArticlesPage';
import MonographsPage from './pages/ResearchPages/monographsPage/MonographsPage'; 
import ConferencesPage from './pages/ResearchPages/conferencesPage/ConferencesPage';




/* Councils Pages — вложены в HomePages: по новой структуре меню Kengashlar
   теперь дочерний пункт Negiz bet (Home), как и Missiya/Boshqaruv/Bo'limlar/
   Jurnal/Bog'lanish — все они уже лежат в HomePages. */
import InstituteScientificCouncilPage from './pages/HomePages/councilsPages/instituteScientificCouncilPage/InstituteScientificCouncilPage';
import CouncilForConferralOfAcademicDegreesPage from './pages/HomePages/councilsPages/councilForConferralOfAcademicDegreesPage/CouncilForConferralOfAcademicDegreesPage';
import EarlyCareerResearchersCouncilPage from './pages/HomePages/councilsPages/earlyCareerResearchersCouncilPage/EarlyCareerResearchersCouncilPage';
import InstituteTradeUnionCommitteePage from './pages/HomePages/councilsPages/instituteTradeUnionCommitteePage/InstituteTradeUnionCommitteePage';
import EthicsCommitteePage from './pages/HomePages/councilsPages/ethicsCommitteePage/EthicsCommitteePage';



/* Staff Page */
import ResearchersPage from './pages/StaffPages/researchersPage/ResearchersPage'
import EarlyCareerResearchersPage from './pages/StaffPages/early-CareerResearchersPage/EarlyCareerResearchersPage'
import ResearchAdvisorsPage from './pages/StaffPages/researchAdvisorsPage/ResearchAdvisorsPage'
import MembershipsPage from './pages/StaffPages/membershipsPage/MembershipsPage'



/* International Cooperation Page */
import InternationalProjectsPage from './pages/InternationalCooperationPages/internationalProjectsPage/InternationalProjectsPage';
import JointPublicationsPage from './pages/InternationalCooperationPages/jointPublicationsPage/JointPublicationsPage';
import InternationalOrganizationsPage from './pages/InternationalCooperationPages/internationalOrganizationsPage/InternationalOrganizationsPage';
import InternationalMeetingsPage from './pages/InternationalCooperationPages/internationalMeetingsPage/InternationalMeetingsPage';
import PartnersPage from './pages/InternationalCooperationPages/partnersPage/PartnersPage';



/* Communication Page */
import MediaCoveragePage from './pages/CommunicationPages/mediaCoveragePage/MediaCoveragePage';
import NationalEventsPage from './pages/CommunicationPages/nationalEventsPage/NationalEventsPage';
import SocialMediaPage from './pages/CommunicationPages/socialMediaPage/SocialMediaPage';
import ExpertisePage from './pages/CommunicationPages/expertisePage/ExpertisePage';
import InstitutionalPage from './pages/CommunicationPages/institutionalPage/InstitutionalPage';
import AntiCorruptionPage from './pages/CommunicationPages/antiCorruptionPage/AntiCorruptionPage';



/* Digitalization Page */
import DigitalGovernancePage from './pages/DigitalizationPages/digitalGovernancePage/DigitalGovernancePage';
import OrcidPage from './pages/DigitalizationPages/orcidPage/OrcidPage';
import CybersecurityPage from './pages/DigitalizationPages/cybersecurityPage/CybersecurityPage';



/* Commercialization Page */
import Year2023Page from './pages/CommercializationPages/year2023Page/Year2023Page';
import Year2024Page from './pages/CommercializationPages/year2024Page/Year2024Page';
import Year2025Page from './pages/CommercializationPages/year2025Page/Year2025Page';
import Year2026Page from './pages/CommercializationPages/year2026Page/Year2026Page';








/* Digital Infrastructure */ 
import SitemapPage from './pages/digitalInfrastructurePages/sitemapPage/SitemapPage';
import DirectoryPage from './pages/digitalInfrastructurePages/directoryPage/DirectoryPage';




// Статичные title/description из public/index.html нужны только ботам превью
// ссылок, которые не запускают JS. В браузере их задаёт Helmet, а сам он
// статичные теги не убирает, так что без этого были бы дубли.
document.querySelectorAll('head [data-static-seo]').forEach((el) => el.remove());

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  //<React.StrictMode>
    <BrowserRouter>

     <HelmetProvider>

      <LanguageProvider>

        <DefaultSeo />
        <ScrollToTop />

        <Routes>

          <Route element={<DashboardLayout />}>

            {/* Home Page */}

            <Route path="/:lang?" element={<HomeRouteGuard />} />

              <Route path="/:lang?/mission" element={<MissionPage />} />
              <Route path="/:lang?/administration" element={<AdministrationPage/>} />
              <Route path="/:lang?/administration/:slug" element={<AdministrationDetailPage/>} />
              {/* key — по той же причине, что у "Yangiliklar" ниже: иначе при переходе
                  между журналами осталась бы открытой вкладка другого журнала. */}
              <Route path={`/:lang?${JOURNALS.anthropological.path}`} element={<JournalPage key="anthropological" journal={JOURNALS.anthropological} />} />
              <Route path={`/:lang?${JOURNALS.materialCulture.path}`} element={<JournalPage key="materialCulture" journal={JOURNALS.materialCulture} />} />
              {/* Раньше оба журнала были на /journal — старые ссылки ведут на первый.
                  ".." + relative="path" заменяет только конец адреса, язык остаётся. */}
              <Route path='/:lang?/journal' element={<Navigate to={`..${JOURNALS.anthropological.path}`} relative="path" replace />} />
              <Route path="/:lang?/contacts" element={<ContactsPage />} />

                {/* News Page */}
                {/* key: без него при переходе "Yangiliklar" <-> "Yutuqlar" React
                    оставил бы тот же экземпляр страницы со списком другого раздела. */}
                <Route path="/:lang?/news" element={<NewsPage key="news" section={POST_SECTIONS.news} />} />
                <Route path="/:lang?/news/:id" element={<NewsDetailPage key="news" section={POST_SECTIONS.news} />} />

              <Route path='/:lang?/journal/:id' element={<JournalIssueDetailPage />} />


                {/* Departments Pages */}

                <Route path='/:lang?/geoanthropology-department' element={<DepartmentDetailPage deptSlug="geoanthropology-department" />} />
                <Route path='/:lang?/archaeological-anthropology-department' element={<DepartmentDetailPage deptSlug="archaeological-anthropology-department" />} />
                <Route path='/:lang?/historical-anthropology-department' element={<DepartmentDetailPage deptSlug="historical-anthropology-department" />} />
                <Route path='/:lang?/socio-cultural-anthropology-department' element={<DepartmentDetailPage deptSlug="socio-cultural-anthropology-department" />} />
                <Route path='/:lang?/archaeological-geophysics-department' element={<DepartmentDetailPage deptSlug="archaeological-geophysics-department" />} />
                {/* Дженерик-маршрут — работает для любого отдела на DepartmentDetailPage. */}
                <Route path='/:lang?/:deptSlug/staff/:slug' element={<StaffDetailPage />} />

              {/* Research Pages */}

              <Route path="/:lang?/articles" element={<ArticlesPage />} />
              <Route path="/:lang?/conferences" element={<ConferencesPage />} />
              <Route path='/:lang?/monographs' element={<MonographsPage />} />


              {/* Councils Pages */}

              <Route path="/:lang?/institute-scientific-council" element={<InstituteScientificCouncilPage />} />
              <Route path="/:lang?/early-career-researchers-council" element={<EarlyCareerResearchersCouncilPage />} />
              <Route path="/:lang?/institute-trade-union-committee" element={<InstituteTradeUnionCommitteePage />} />
              <Route path="/:lang?/council-for-conferral-of-academic-degrees" element={<CouncilForConferralOfAcademicDegreesPage />} />
              <Route path="/:lang?/ethics-committee" element={<EthicsCommitteePage />} />


              {/* Staff Pages */}

              <Route path="/:lang?/researchers" element={<ResearchersPage />} />
              <Route path="/:lang?/early-career-researchers" element={<EarlyCareerResearchersPage />} />
              <Route path="/:lang?/research-advisors" element={<ResearchAdvisorsPage />} />
              {/* Yangi xodimlar — объявления о вакансиях, тот же формат, что и новости (ведутся в админке) */}
              <Route path="/:lang?/new-staff" element={<NewsPage key="vacancies" section={POST_SECTIONS.vacancies} />} />
              <Route path="/:lang?/new-staff/:id" element={<NewsDetailPage key="vacancies" section={POST_SECTIONS.vacancies} />} />
              {/* Yutuqlar — тот же формат, что и новости (ведутся в админке, там же копирование между разделами) */}
              <Route path="/:lang?/achievements" element={<NewsPage key="achievements" section={POST_SECTIONS.achievements} />} />
              <Route path="/:lang?/achievements/:id" element={<NewsDetailPage key="achievements" section={POST_SECTIONS.achievements} />} />
              <Route path="/:lang?/memberships" element={<MembershipsPage />} />


              {/* International Cooperation Pages */}

              <Route path="/:lang?/international-projects" element={<InternationalProjectsPage />} />
              <Route path="/:lang?/joint-publications" element={<JointPublicationsPage />} />
              <Route path="/:lang?/international-organizations" element={<InternationalOrganizationsPage />} />
              <Route path="/:lang?/international-meetings" element={<InternationalMeetingsPage />} />
              <Route path="/:lang?/partners" element={<PartnersPage />} />
              

              {/* Communication Pages */}

              <Route path="/:lang?/media-coverage" element={<MediaCoveragePage />} />
              <Route path="/:lang?/national-events" element={<NationalEventsPage />} />
              <Route path="/:lang?/social-media" element={<SocialMediaPage />} />
              <Route path="/:lang?/expertise" element={<ExpertisePage />} />
              <Route path="/:lang?/institutional" element={<InstitutionalPage />} />
              <Route path="/:lang?/anti-corruption" element={<AntiCorruptionPage />} />


              {/* Digitalization Pages */}

              <Route path="/:lang?/digital-governance" element={<DigitalGovernancePage />} />
              <Route path="/:lang?/orcid" element={<OrcidPage />} />
              <Route path="/:lang?/cybersecurity" element={<CybersecurityPage />} />


              {/* Commercialization Pages */}

              <Route path="/:lang?/year-2023" element={<Year2023Page />} />
              <Route path="/:lang?/year-2024" element={<Year2024Page />} />
              <Route path="/:lang?/year-2025" element={<Year2025Page />} />
              <Route path="/:lang?/year-2026" element={<Year2026Page />} />




              {/* Digital Infrastructure */}

              <Route path="/:lang?/site-map" element={<SitemapPage />} />

              <Route path="/:lang?/directory" element={<DirectoryPage />} />


              {/* Other Pages */}

              <Route path="/:lang?/search" element={<SearchPage />} />



              {/* 404 Page — должен быть последним, иначе перехватит остальные маршруты */}

              <Route path="*" element={<NotFoundPage />} />

          </Route>



          

        </Routes>

      </LanguageProvider>

     </HelmetProvider>

    </BrowserRouter>
  //</React.StrictMode>
);


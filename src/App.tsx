import { Layout } from './components/Layout';
import { LanguageProvider, useLanguage } from './i18n/LanguageContext';
import { ContactPage } from './pages/ContactPage';
import { FounderPage } from './pages/FounderPage';
import { HomePage } from './pages/HomePage';

function PageView() {
  const { page } = useLanguage();

  return (
    <Layout>
      <div key={page} className="animate-page-enter">
        {page === 'home' && <HomePage />}
        {page === 'founder' && <FounderPage />}
        {page === 'contact' && <ContactPage />}
      </div>
    </Layout>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <PageView />
    </LanguageProvider>
  );
}

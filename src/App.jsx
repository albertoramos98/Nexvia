import React, { useState, useEffect } from 'react';
import { useReveal } from './hooks/useReveal';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { AIAssistant } from './components/AIAssistant';
import { About } from './components/About';
import { Categories } from './components/Categories';
import { Catalog } from './components/Catalog';
import { Differentials } from './components/Differentials';
import { Deadlines } from './components/Deadlines';
import { CnpjNotice } from './components/CnpjNotice';
import { ContactForm } from './components/ContactForm';
import { Footer } from './components/Footer';
import { WhatsAppFloat } from './components/WhatsAppFloat';
import { PrivacyModal } from './components/PrivacyModal';
import { AdminPage } from './pages/AdminPage';
import { SiteContentProvider } from './context/SiteContentContext';

function MainSite({ onNavigateAdmin }) {
  useReveal();
  const [catalogFilter, setCatalogFilter] = useState('todos');
  const [isPrivacyOpen, setIsPrivacyOpen] = useState(false);

  return (
    <div className="relative overflow-x-clip min-h-screen selection:bg-cyan selection:text-navy">
      <Header />
      <main>
        <Hero />
        <AIAssistant />
        <About />
        <Categories onSelectCategory={(catId) => setCatalogFilter(catId)} />
        <Catalog
          filter={catalogFilter}
          onFilterChange={(newFilter) => setCatalogFilter(newFilter)}
        />
        <Differentials />
        <Deadlines />
        <CnpjNotice />
        <ContactForm />
      </main>
      <Footer
        onOpenPrivacy={() => setIsPrivacyOpen(true)}
        onNavigateAdmin={onNavigateAdmin}
      />
      <WhatsAppFloat />
      <PrivacyModal isOpen={isPrivacyOpen} onClose={() => setIsPrivacyOpen(false)} />
    </div>
  );
}

export function App() {
  const getIsAdmin = () => {
    if (typeof window === 'undefined') return false;
    const path = window.location.pathname;
    const hash = window.location.hash;
    const search = window.location.search;
    return path.includes('/admin') || hash.includes('/admin') || search.includes('admin');
  };

  const [isAdminRoute, setIsAdminRoute] = useState(getIsAdmin);

  useEffect(() => {
    const handleLocationChange = () => {
      setIsAdminRoute(getIsAdmin());
    };

    window.addEventListener('popstate', handleLocationChange);
    window.addEventListener('hashchange', handleLocationChange);

    return () => {
      window.removeEventListener('popstate', handleLocationChange);
      window.removeEventListener('hashchange', handleLocationChange);
    };
  }, []);

  const navigateTo = (path) => {
    try {
      window.history.pushState(null, '', path);
    } catch {
      window.location.hash = path;
    }
    setIsAdminRoute(path.includes('/admin'));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <SiteContentProvider>
      {isAdminRoute ? (
        <AdminPage onNavigateHome={() => navigateTo('/')} />
      ) : (
        <MainSite onNavigateAdmin={() => navigateTo('/admin')} />
      )}
    </SiteContentProvider>
  );
}

export default App;

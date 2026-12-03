import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import About from './pages/About';
import Schedule from './pages/Schedule';
import ServiceDetail from './pages/ServiceDetail';
import Ambulances from './pages/Ambulances';
import Privacy from './pages/Privacy';
import Terms from './pages/Terms';
import Plans from './pages/Plans';
import ClientPortal from './pages/ClientPortal';
import ClientArea from './pages/ClientArea';
import AccreditedArea from './pages/AccreditedArea';
import ClientAccount from './pages/ClientAccount';
import Footer from './components/Footer';
import WhatsAppButton from './components/WhatsAppButton';
import ChatBot from './components/ChatBot';
import ScheduleModal from './components/ScheduleModal';
import { RequestFormMode } from './components/UnifiedRequestForm';

export type Page =
  | 'home'
  | 'about'
  | 'service-detail'
  | 'ambulances'
  | 'schedule'
  | 'plans'
  | 'client-portal'
  | 'client-area'
  | 'accredited-area'
  | 'client-account'
  | 'privacy'
  | 'terms';

function getInitialRoute(): { page: Page; serviceId: string | null } {
  const params = new URLSearchParams(window.location.search);
  const pageParam = params.get('page') as Page | null;
  const serviceParam = params.get('service');

  const validPages: Page[] = [
    'home',
    'about',
    'service-detail',
    'ambulances',
    'schedule',
    'plans',
    'client-portal',
    'client-area',
    'accredited-area',
    'client-account',
    'privacy',
    'terms'
  ];

  if (pageParam && validPages.includes(pageParam)) {
    return { page: pageParam, serviceId: serviceParam };
  }
  return { page: 'home', serviceId: null };
}

const App: React.FC = () => {
  const initial = getInitialRoute();
  const [scrolled, setScrolled] = useState(false);
  const [currentPage, setCurrentPage] = useState<Page>(initial.page);
  const [selectedServiceId, setSelectedServiceId] = useState<string | null>(initial.serviceId);
  const [selectedProtocol, setSelectedProtocol] = useState<string | null>(null);
  const [selectedVerifier, setSelectedVerifier] = useState<string | null>(null);
  const [isQuickModalOpen, setIsQuickModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState<RequestFormMode>('removal');

  const openUnifiedModal = (mode: RequestFormMode = 'removal') => {
    setModalMode(mode);
    setIsQuickModalOpen(true);
  };

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handlePopState = () => {
      const route = getInitialRoute();
      setCurrentPage(route.page);
      setSelectedServiceId(route.serviceId);
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigate = (page: Page, serviceId: string | null = null) => {
    setCurrentPage(page);
    setSelectedServiceId(serviceId);
    if (page !== 'client-area') {
      setSelectedProtocol(null);
      setSelectedVerifier(null);
    }

    const url = new URL(window.location.href);
    if (page === 'home') {
      url.searchParams.delete('page');
      url.searchParams.delete('service');
    } else {
      url.searchParams.set('page', page);
      if (serviceId) {
        url.searchParams.set('service', serviceId);
      } else {
        url.searchParams.delete('service');
      }
    }
    window.history.pushState({}, '', url.toString());
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectRemovalLookup = (protocol: string, verifier: string) => {
    setSelectedProtocol(protocol);
    setSelectedVerifier(verifier);
    navigate('client-area');
  };

  return (
    <div className="min-h-screen flex flex-col relative overflow-x-hidden bg-white">
      <Navbar
        scrolled={scrolled}
        navigate={navigate}
        currentPage={currentPage}
        onOpenQuickModal={() => openUnifiedModal('removal')}
        onOpenEventModal={() => openUnifiedModal('event')}
      />

      <main className="flex-grow">
        {currentPage === 'home' && (
          <Home onNavigate={navigate} onOpenRequestModal={() => openUnifiedModal('removal')} />
        )}
        {currentPage === 'about' && <About />}
        {currentPage === 'schedule' && <Schedule />}
        {currentPage === 'ambulances' && (
          <Ambulances onNavigate={navigate} onOpenRequestModal={() => openUnifiedModal('removal')} />
        )}
        {currentPage === 'plans' && <Plans onNavigate={navigate} />}
        {currentPage === 'client-portal' && (
          <ClientPortal
            onNavigate={navigate}
            onSelectRemovalLookup={handleSelectRemovalLookup}
            onOpenRequestModal={() => openUnifiedModal('removal')}
          />
        )}
        {currentPage === 'client-area' && (
          <ClientArea
            onNavigate={navigate}
            initialProtocol={selectedProtocol}
            initialVerifier={selectedVerifier}
            onOpenRequestModal={() => openUnifiedModal('removal')}
          />
        )}
        {currentPage === 'accredited-area' && <AccreditedArea onNavigate={navigate} />}
        {currentPage === 'client-account' && <ClientAccount onNavigate={navigate} />}
        {currentPage === 'privacy' && <Privacy onNavigate={navigate} />}
        {currentPage === 'terms' && <Terms onNavigate={navigate} />}
        {currentPage === 'service-detail' && selectedServiceId && (
          <ServiceDetail
            serviceId={selectedServiceId}
            onNavigate={navigate}
            onOpenRequestModal={() => openUnifiedModal('removal')}
            onOpenEventModal={() => openUnifiedModal('event')}
          />
        )}
      </main>

      <Footer navigate={navigate} />
      <WhatsAppButton />
      <ChatBot onNavigate={navigate} onOpenRequestModal={openUnifiedModal} />
      <ScheduleModal
        isOpen={isQuickModalOpen}
        onClose={() => setIsQuickModalOpen(false)}
        initialMode={modalMode}
      />
    </div>
  );
};

export default App;

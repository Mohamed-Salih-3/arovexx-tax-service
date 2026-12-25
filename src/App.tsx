/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { Header, type PageId } from './components/Header.tsx';
import { AnnouncementBar } from './components/AnnouncementBar.tsx';
import { Footer } from './components/Footer.tsx';
import { HomePage } from './pages/HomePage.tsx';
import { AboutPage } from './pages/AboutPage.tsx';
import { ServicesPage } from './pages/ServicesPage.tsx';
import { ResourcesPage } from './pages/ResourcesPage.tsx';
import { ContactPage } from './pages/ContactPage.tsx';
import { ServiceDetailModal } from './components/ServiceDetailModal.tsx';
import { ConsultationModal } from './components/ConsultationModal.tsx';
import { PrivacyPolicyModal } from './components/PrivacyPolicyModal.tsx';
import { FloatingWhatsApp } from './components/FloatingWhatsApp.tsx';
import { SERVICES_DATA, type ServiceItem } from './data/servicesData.ts';

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageId>('home');
  
  // Modal states
  const [activeServiceDetail, setActiveServiceDetail] = useState<ServiceItem | null>(null);
  const [consultationOpen, setConsultationOpen] = useState(false);
  const [consultationServiceId, setConsultationServiceId] = useState<string | undefined>(undefined);
  const [privacyPolicyOpen, setPrivacyPolicyOpen] = useState(false);

  // Navigation handler
  const handleNavigate = (page: PageId, targetServiceId?: string) => {
    setCurrentPage(page);
    if (targetServiceId) {
      const found = SERVICES_DATA.find((s) => s.id === targetServiceId);
      if (found) {
        setActiveServiceDetail(found);
      }
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Open detail modal for a specific service
  const handleOpenServiceDetail = (serviceId: string) => {
    const srv = SERVICES_DATA.find((s) => s.id === serviceId);
    if (srv) {
      setActiveServiceDetail(srv);
    }
  };

  // Open consultation modal
  const handleOpenConsultation = (serviceId?: string) => {
    setConsultationServiceId(serviceId);
    setConsultationOpen(true);
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-800">
      
      {/* 1. Scrolling Announcement Bar (Marquee) - At the very top */}
      <AnnouncementBar
        onOpenConsultation={handleOpenConsultation}
      />

      {/* 2. Main Navigation Header - Directly below Announcement Bar */}
      <Header
        currentPage={currentPage}
        onNavigate={handleNavigate}
        onOpenConsultation={handleOpenConsultation}
      />

      {/* 3. Main Page Content (Hero Section, etc.) */}
      <main className="flex-1">


        {currentPage === 'home' && (
          <HomePage
            onNavigate={handleNavigate}
            onOpenConsultation={handleOpenConsultation}
            onOpenServiceDetail={handleOpenServiceDetail}
          />
        )}

        {currentPage === 'about' && (
          <AboutPage
            onNavigate={handleNavigate}
            onOpenConsultation={() => handleOpenConsultation()}
          />
        )}

        {currentPage === 'services' && (
          <ServicesPage
            onNavigate={handleNavigate}
            onOpenConsultation={handleOpenConsultation}
            onOpenServiceDetail={handleOpenServiceDetail}
          />
        )}

        {currentPage === 'resources' && (
          <ResourcesPage
            onNavigate={handleNavigate}
            onOpenConsultation={() => handleOpenConsultation()}
          />
        )}

        {currentPage === 'contact' && (
          <ContactPage
            onOpenPrivacyPolicy={() => setPrivacyPolicyOpen(true)}
            initialServiceId={consultationServiceId}
          />
        )}
      </main>

      {/* 3. Footer */}
      <Footer
        onNavigate={handleNavigate}
        onOpenPrivacyPolicy={() => setPrivacyPolicyOpen(true)}
        onOpenServiceDetail={handleOpenServiceDetail}
      />

      {/* 4. Floating WhatsApp Trigger */}
      <FloatingWhatsApp />

      {/* 5. Modals */}
      <ServiceDetailModal
        service={activeServiceDetail}
        onClose={() => setActiveServiceDetail(null)}
        onEnquire={(serviceId) => {
          setActiveServiceDetail(null);
          handleOpenConsultation(serviceId);
        }}
      />

      <ConsultationModal
        isOpen={consultationOpen}
        onClose={() => setConsultationOpen(false)}
        preselectedServiceId={consultationServiceId}
      />

      <PrivacyPolicyModal
        isOpen={privacyPolicyOpen}
        onClose={() => setPrivacyPolicyOpen(false)}
      />

    </div>
  );
}

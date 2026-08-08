import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Facebook, Instagram, Twitter, Mail, Phone, MapPin, Award } from 'lucide-react';
import { Tab } from './types';
import Header from './components/Header';
import HomeView from './components/HomeView';
import AcademyView from './components/AcademyView';
import StaffView from './components/StaffView';
import ActivitiesView from './components/ActivitiesView';
import SponsorView from './components/SponsorView';
import ContactView from './components/ContactView';
import InscriptionView from './components/InscriptionView';

const HeaderWithProps = Header as React.ComponentType<any>;
const HomeViewWithProps = HomeView as React.ComponentType<any>;
const AcademyViewWithProps = AcademyView as React.ComponentType<any>;
const StaffViewWithProps = StaffView as React.ComponentType<any>;
const ActivitiesViewWithProps = ActivitiesView as React.ComponentType<any>;
const SponsorViewWithProps = SponsorView as React.ComponentType<any>;
const ContactViewWithProps = ContactView as React.ComponentType<any>;
const InscriptionViewWithProps = InscriptionView as React.ComponentType<any>;

export default function App() {
  const [activeTab, setActiveTab] = useState<Tab>('accueil');
  const [preFilledSubject, setPreFilledSubject] = useState<string>('');

  const renderActiveView = () => {
    switch (activeTab) {
      case 'accueil':
        return <HomeViewWithProps setActiveTab={setActiveTab} />;
      case 'academie':
        return <AcademyViewWithProps setActiveTab={setActiveTab} />;
      case 'staff':
        return <StaffViewWithProps />;
      case 'activites':
        return <ActivitiesViewWithProps setActiveTab={setActiveTab} />;
      case 'sponsoring':
        return (
          <SponsorViewWithProps
            setActiveTab={setActiveTab}
            setPreFilledSubject={setPreFilledSubject}
          />
        );
      case 'contact':
        return (
          <ContactViewWithProps
            preFilledSubject={preFilledSubject}
            setPreFilledSubject={setPreFilledSubject}
          />
        );
      case 'inscription':
        return <InscriptionViewWithProps />;
      default:
        return <HomeViewWithProps setActiveTab={setActiveTab} />;
    }
  };

  return (
    <div className="min-h-screen bg-[#fcf9f8] text-[#1c1b1b] flex flex-col font-sans selection:bg-primary-container/20 selection:text-primary">
      {/* HEADER NAVBAR */}
      <Header activeTab={activeTab} setActiveTab={setActiveTab} />

      {/* MAIN CONTENT WRAPPER */}
      <main className="flex-grow pt-24 md:pt-28">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
          >
            {renderActiveView()}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* FOOTER SECTION */}
      <footer className="bg-secondary w-full pt-section-gap pb-8 grid grid-cols-1 md:grid-cols-4 gap-gutter max-w-container-max mx-auto px-margin-mobile text-on-secondary">
        <div className="col-span-1 md:col-span-1 mb-8 md:mb-0">
          <img src="src/assets/images/logo.png?v=3" alt="Arise Basketball Academy" className="h-24 md:h-32 w-auto mb-4 object-contain" />
          <p className="font-body-md text-body-md opacity-80 mb-6">Bâtir ensemble l'avenir par le sport.</p>
        </div>
        <div>
          <h4 className="font-headline-sm text-headline-sm text-court-white mb-4">Navigation</h4>
          <ul className="space-y-3 font-label-md text-label-md">
            <li>
              <button onClick={() => { setActiveTab('accueil'); window.scrollTo({ top: 0, behavior: 'smooth' }); }} className="text-on-secondary/80 hover:text-court-white transition-colors hover:translate-x-1 duration-200 inline-block cursor-pointer">Accueil</button>
            </li>
            <li>
              <button onClick={() => { setActiveTab('academie'); window.scrollTo({ top: 0, behavior: 'smooth' }); }} className="text-on-secondary/80 hover:text-court-white transition-colors hover:translate-x-1 duration-200 inline-block cursor-pointer">L'Académie</button>
            </li>
            <li>
              <button onClick={() => { setActiveTab('staff'); window.scrollTo({ top: 0, behavior: 'smooth' }); }} className="text-on-secondary/80 hover:text-court-white transition-colors hover:translate-x-1 duration-200 inline-block cursor-pointer">Le Staff</button>
            </li>
            <li>
              <button onClick={() => { setActiveTab('activites'); window.scrollTo({ top: 0, behavior: 'smooth' }); }} className="text-on-secondary/80 hover:text-court-white transition-colors hover:translate-x-1 duration-200 inline-block cursor-pointer">Activités</button>
            </li>
            <li>
              <button onClick={() => { setActiveTab('sponsoring'); window.scrollTo({ top: 0, behavior: 'smooth' }); }} className="text-on-secondary/80 hover:text-court-white transition-colors hover:translate-x-1 duration-200 inline-block cursor-pointer">Partenaires & Sponsoring</button>
            </li>
            <li>
              <button onClick={() => { setActiveTab('contact'); window.scrollTo({ top: 0, behavior: 'smooth' }); }} className="text-on-secondary/80 hover:text-court-white transition-colors hover:translate-x-1 duration-200 inline-block cursor-pointer">Contact</button>
            </li>
            <li>
              <button onClick={() => { setActiveTab('inscription'); window.scrollTo({ top: 0, behavior: 'smooth' }); }} className="text-on-secondary/80 hover:text-court-white transition-colors hover:translate-x-1 duration-200 inline-block cursor-pointer font-bold text-primary">S'inscrire</button>
            </li>
          </ul>
        </div>
        <div>
          <h4 className="font-headline-sm text-headline-sm text-court-white mb-4">Contact</h4>
          <ul className="space-y-3 font-body-md text-body-md opacity-80">
            <li className="flex items-start gap-2">
              <span className="material-symbols-outlined text-[20px]">location_on</span>
              <span>Gymnase du Lycée de la Révolution<br />Ouenzé, Brazzaville</span>
            </li>
            <li className="flex items-center gap-2">
              <span className="material-symbols-outlined text-[20px]">mail</span>
              <a className="hover:text-court-white transition-colors" href="mailto:contact@arisebasketball.com">contact@arisebasketball.com</a>
            </li>
            <li className="flex items-start gap-2">
              <span className="material-symbols-outlined text-[20px]">phone</span>
              <div className="flex flex-col">
                <span>06 617 83 53</span>
                <span>06 517 57 57</span>
                <span>05 722 11 11</span>
              </div>
            </li>
          </ul>
        </div>
        <div>
          <h4 className="font-headline-sm text-headline-sm text-court-white mb-4">Suivez-nous</h4>
          <div className="flex gap-4">
            <a className="w-12 h-12 rounded-full bg-primary-container flex items-center justify-center text-court-white hover:bg-primary transition-colors" href="https://facebook.com" target="_blank" rel="noopener noreferrer">
                              <Facebook size={24} />
                            </a>
                            <a className="w-12 h-12 rounded-full bg-primary-container flex items-center justify-center text-court-white hover:bg-primary transition-colors" href="https://instagram.com" target="_blank" rel="noopener noreferrer">
                              <Instagram size={24} />
                            </a>
          </div>
        </div>
        <div className="col-span-1 md:col-span-4 mt-12 pt-8 border-t border-on-secondary/20 text-center font-body-md text-body-md opacity-60">
           ARISE Basketball Academy. Tous droits réservés.
        </div>
      </footer>
    </div>
  );
}

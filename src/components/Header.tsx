import React, { useState } from 'react';
import { Tab } from '../types';

interface HeaderProps {
  activeTab: Tab;
  setActiveTab: (tab: Tab) => void;
}

export default function Header({ activeTab, setActiveTab }: HeaderProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navigationItems: { label: string; tab: Tab }[] = [
    { label: 'Accueil', tab: 'accueil' },
    { label: "L'Académie", tab: 'academie' },
    { label: 'Le Staff', tab: 'staff' },
    { label: 'Activités', tab: 'activites' },
    { label: 'Partenaires & Sponsoring', tab: 'sponsoring' },
    { label: 'Contact', tab: 'contact' },
  ];

  const handleTabClick = (tab: Tab) => {
    setActiveTab(tab);
    setIsMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <nav className="bg-surface/95 backdrop-blur-md fixed top-0 w-full z-50 border-b border-outline-variant shadow-sm transition-transform">
      <div className="flex justify-between items-center h-24 md:h-28 px-margin-mobile md:px-gutter max-w-container-max mx-auto">
        {/* Brand Logo */}
        <button
          onClick={() => handleTabClick('accueil')}
          className="cursor-pointer"
          id="nav-logo"
        >
          <img src="src/assets/images/logo.png?v=3" alt="Arise Basketball Academy" className="h-20 md:h-24 w-auto object-contain" />
        </button>

        {/* Desktop Navigation */}
        <div className="hidden lg:flex space-x-6 items-center">
          {navigationItems.map((item) => {
            const isActive = activeTab === item.tab;
            return (
              <button
                key={item.tab}
                onClick={() => handleTabClick(item.tab)}
                id={`nav-item-${item.tab}`}
                className={`font-label-md text-label-md transition-all duration-300 px-3 py-2 rounded scale-95 active:scale-90 cursor-pointer ${
                  isActive
                    ? 'text-primary border-b-2 border-primary font-bold pb-1'
                    : 'text-on-surface-variant hover:text-primary hover:bg-primary/5'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-4">
          {/* Sign Up CTA Button */}
          <button
            onClick={() => handleTabClick('inscription')}
            id="nav-cta-inscription"
            className="hidden lg:inline-flex bg-primary-container text-court-white font-label-md text-label-md px-6 py-3 rounded hover:bg-primary-container/90 transition-colors scale-95 active:scale-90 cursor-pointer"
          >
            S'inscrire
          </button>

          {/* Sponsor CTA Button */}
          <button
            onClick={() => handleTabClick('sponsoring')}
            id="nav-cta-sponsor"
            className="hidden lg:inline-flex border-2 border-primary-container text-primary-container font-label-md text-label-md px-6 py-2.5 rounded hover:bg-primary-container/10 transition-colors scale-95 active:scale-90 cursor-pointer"
          >
            Sponsoriser
          </button>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            id="nav-mobile-toggle"
            aria-label="Menu"
            className="lg:hidden text-on-surface p-2 cursor-pointer"
          >
            <span className="material-symbols-outlined" style={{ fontSize: '28px' }}>
              {isMobileMenuOpen ? 'close' : 'menu'}
            </span>
          </button>
        </div>
      </div>

      {/* Mobile Drawer Overlay */}
      {isMobileMenuOpen && (
        <div
          className="lg:hidden fixed inset-0 top-20 bg-black/50 z-40 backdrop-blur-sm transition-all duration-300"
          onClick={() => setIsMobileMenuOpen(false)}
        >
          <div
            className="bg-surface w-full max-h-[calc(100vh-5rem)] overflow-y-auto shadow-xl py-6 px-4 animate-in slide-in-from-top duration-200 flex flex-col gap-4 border-t border-outline-variant"
            onClick={(e) => e.stopPropagation()}
          >
            <nav className="flex flex-col space-y-1">
              {navigationItems.map((item) => {
                const isActive = activeTab === item.tab;
                return (
                  <button
                    key={item.tab}
                    onClick={() => handleTabClick(item.tab)}
                    id={`mobile-nav-item-${item.tab}`}
                    className={`w-full text-left font-label-md text-label-md py-3 px-4 rounded transition-all duration-150 ${
                      isActive
                        ? 'bg-primary-container/10 text-primary font-bold border-l-4 border-primary-container pl-3'
                        : 'text-on-surface-variant hover:bg-primary/5 hover:text-primary'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </nav>

            <button
              onClick={() => handleTabClick('inscription')}
              id="mobile-nav-cta-inscription"
              className="w-full bg-primary-container text-court-white font-label-md text-label-md py-3 px-4 rounded hover:bg-primary-container/90 text-center shadow-md cursor-pointer"
            >
              S'inscrire
            </button>
            <button
              onClick={() => handleTabClick('sponsoring')}
              id="mobile-nav-cta-sponsor"
              className="w-full border-2 border-primary-container text-primary-container font-label-md text-label-md py-2.5 px-4 rounded hover:bg-primary-container/10 text-center cursor-pointer"
            >
              Sponsoriser
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}

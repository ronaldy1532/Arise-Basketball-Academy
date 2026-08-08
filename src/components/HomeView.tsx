import React from 'react';
import { Tab } from '../types';

interface HomeViewProps {
  setActiveTab: (tab: Tab) => void;
}

export default function HomeView({ setActiveTab }: HomeViewProps) {
  const handleTabClick = (tab: Tab) => {
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      {/* Hero Section */}
      <section className="relative h-[90vh] min-h-[600px] flex items-center justify-center overflow-hidden -mt-24 md:-mt-28">
        <div className="absolute inset-0 z-0">
          <img className="w-full h-full object-cover object-center" alt="Dynamic wide shot of youth basketball players in action on an indoor court, high energy, bright gym lighting, modern sports aesthetic, professional photography style." src="src/assets/images/academy.jpeg?v=3" />
          <div className="absolute inset-0 bg-overlay-dark"></div>
        </div>
        <div className="relative z-10 text-center px-margin-mobile md:px-gutter max-w-container-max mx-auto flex flex-col items-center pt-24 md:pt-28">
          <h1 className="font-headline-xl text-headline-xl text-court-white text-shadow mb-6">ARISE BASKETBALL ACADEMY</h1>
          <p className="font-body-lg text-body-lg text-court-white/90 max-w-2xl mx-auto mb-10 text-shadow">Bâtir ensemble, c'est préparer un avenir où chacun a sa place.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button onClick={() => handleTabClick('inscription')} className="bg-primary-container text-on-primary font-headline-sm text-headline-sm px-8 py-3 rounded hover:bg-primary-container/90 transition-colors uppercase tracking-wide cursor-pointer">S'inscrire à l'Académie</button>
            <button onClick={() => handleTabClick('activites')} className="bg-transparent border-2 border-court-white text-court-white font-headline-sm text-headline-sm px-8 py-3 rounded hover:bg-court-white hover:text-[#294678] transition-colors uppercase tracking-wide cursor-pointer">Découvrir nos actions</button>
          </div>
        </div>
        {/* Orange Wave Separator */}
        <div className="wave-separator">
          <svg data-name="Layer 1" preserveAspectRatio="none" viewBox="0 0 1200 120" xmlns="http://www.w3.org/2000/svg">
            <path className="shape-fill" d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V120H0V0C73.49,29.98,154.51,69.58,230.17,70.9,261.27,71.45,291.82,61.94,321.39,56.44Z"></path>
          </svg>
        </div>
      </section>

      {/* Intro/Pillars Section (Overlapping the wave slightly via padding) */}
      <section className="bg-primary-container pt-wave-height pb-section-gap px-margin-mobile md:px-gutter relative">
        <div className="max-w-container-max mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter">
            {/* Pillar 1 */}
            <div className="flex flex-col items-center text-center text-court-white group">
              <div className="w-20 h-20 rounded-full bg-court-white/20 flex items-center justify-center mb-6 group-hover:bg-court-white/30 transition-colors">
                <span className="material-symbols-outlined text-[40px]">sports_basketball</span>
              </div>
              <h3 className="font-headline-sm text-headline-sm mb-3">Développement Sportif</h3>
              <p className="font-body-md text-body-md opacity-90">Formation d'excellence pour les jeunes talents avec des coachs professionnels.</p>
            </div>
            {/* Pillar 2 */}
            <div className="flex flex-col items-center text-center text-court-white group">
              <div className="w-20 h-20 rounded-full bg-court-white/20 flex items-center justify-center mb-6 group-hover:bg-court-white/30 transition-colors">
                <span className="material-symbols-outlined text-[40px]">school</span>
              </div>
              <h3 className="font-headline-sm text-headline-sm mb-3">Éducation & Valeurs</h3>
              <p className="font-body-md text-body-md opacity-90">Accompagnement scolaire et transmission des valeurs de respect et de dépassement.</p>
            </div>
            {/* Pillar 3 */}
            <div className="flex flex-col items-center text-center text-court-white group">
              <div className="w-20 h-20 rounded-full bg-court-white/20 flex items-center justify-center mb-6 group-hover:bg-court-white/30 transition-colors">
                <span className="material-symbols-outlined text-[40px]">groups</span>
              </div>
              <h3 className="font-headline-sm text-headline-sm mb-3">Impact Communautaire</h3>
              <p className="font-body-md text-body-md opacity-90">Créer des opportunités et un environnement sain pour la jeunesse locale.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Qui sommes-nous Section */}
      <section className="py-section-gap px-margin-mobile md:px-gutter bg-surface relative">
        <div className="wave-separator-top">
          <svg data-name="Layer 1" preserveAspectRatio="none" viewBox="0 0 1200 120" xmlns="http://www.w3.org/2000/svg">
            <path className="shape-fill" d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V120H0V0C73.49,29.98,154.51,69.58,230.17,70.9,261.27,71.45,291.82,61.94,321.39,56.44Z"></path>
          </svg>
        </div>
        <div className="max-w-container-max mx-auto mt-wave-height">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="font-headline-lg text-headline-lg text-[#294678] mb-6 uppercase">Qui sommes-nous ?</h2>
              <p className="font-body-lg text-body-lg mb-6 text-on-surface-variant">
                Arise Basketball Academy est plus qu'un simple club sportif. C'est un véritable centre de vie dédié à l'émancipation de la jeunesse par le sport.
              </p>
              <p className="font-body-md text-body-md mb-8 text-on-surface-variant">
                Fondée sur la conviction que le basketball est un formidable vecteur social, notre académie s'engage à offrir un encadrement de qualité, tant sur les parquets qu'en dehors. Nous formons des athlètes, mais surtout des citoyens responsables, prêts à relever les défis de demain.
              </p>
              <button onClick={() => handleTabClick('academie')} className="inline-flex items-center gap-2 text-primary-container font-label-md text-label-md hover:text-primary transition-colors group cursor-pointer">
                Découvrir notre histoire
                <span className="material-symbols-outlined group-hover:translate-x-1 transition-transform">arrow_forward</span>
              </button>
            </div>
            <div className="relative rounded-lg overflow-hidden border border-outline-variant shadow-lg group">
              <img className="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-500" alt="Leadership of Arise Basketball Academy in a formal interview setting at the basketball court." src="src/assets/images/soutenir.jpeg?v=3" />
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section (Orange) */}
      <section className="bg-primary-container py-16 px-margin-mobile md:px-gutter text-court-white">
        <div className="max-w-container-max mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="font-stat-number text-stat-number mb-2">250+</div>
              <div className="font-label-md text-label-md uppercase tracking-wider opacity-90">Athlètes formés</div>
            </div>
            <div>
              <div className="font-stat-number text-stat-number mb-2">20</div>
              <div className="font-label-md text-label-md uppercase tracking-wider opacity-90">Entraîneurs qualifiés</div>
            </div>
            <div>
              <div className="font-stat-number text-stat-number mb-2">20+</div>
              <div className="font-label-md text-label-md uppercase tracking-wider opacity-90">Bourses d'études</div>
            </div>
            <div>
              <div className="font-stat-number text-stat-number mb-2">100%</div>
              <div className="font-label-md text-label-md uppercase tracking-wider opacity-90">Engagement social</div>
            </div>
          </div>
        </div>
      </section>

      {/* Activités Preview */}
      <section className="py-section-gap px-margin-mobile md:px-gutter bg-surface-container-low">
        <div className="max-w-container-max mx-auto">
          <div className="flex justify-between items-end mb-12">
            <h2 className="font-headline-lg text-headline-lg text-[#294678] uppercase">Nos Activités</h2>
            <button onClick={() => handleTabClick('activites')} className="hidden md:inline-flex items-center gap-2 text-primary-container font-label-md text-label-md hover:text-primary transition-colors cursor-pointer">
              Voir tout <span className="material-symbols-outlined">arrow_forward</span>
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter">
            {/* Activity Card 1 */}
            <div className="bg-surface rounded border border-outline-variant overflow-hidden group hover:bg-primary-container transition-colors duration-300">
              <div className="h-48 overflow-hidden">
                <img className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" alt="Close up action shot of a young player dribbling a basketball during an intense training session, focus and determination, indoor gym setting." src="src/assets/images/accueil.jpeg?v=3" />
              </div>
              <div className="p-6">
                <h3 className="font-headline-md text-headline-md text-on-surface group-hover:text-court-white mb-3">Camps d'Entraînement</h3>
                <p className="font-body-md text-body-md text-on-surface-variant group-hover:text-court-white/90">Des sessions intensives pendant les vacances pour perfectionner la technique et la tactique individuelle.</p>
              </div>
            </div>
            {/* Activity Card 2 */}
            <div className="bg-surface rounded border border-outline-variant overflow-hidden group hover:bg-primary-container transition-colors duration-300">
              <div className="h-48 overflow-hidden">
                <img className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" alt="Stage de Basketball 2e Édition" src="src/assets/images/locaux.jpeg?v=3" />
              </div>
              <div className="p-6">
                <h3 className="font-headline-md text-headline-md text-on-surface group-hover:text-court-white mb-3">Tournois Locaux</h3>
                <p className="font-body-md text-body-md text-on-surface-variant group-hover:text-court-white/90">Organisation et participation à des tournois régionaux pour développer l'esprit de compétition.</p>
              </div>
            </div>
            {/* Activity Card 3 */}
            <div className="bg-surface rounded border border-outline-variant overflow-hidden group hover:bg-primary-container transition-colors duration-300">
              <div className="h-48 overflow-hidden">
                <img className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" alt="Young children of Arise Basketball Academy during a training session, holding basketballs and wearing team jerseys." src="src/assets/images/soutien-scolaire.jpeg?v=3" />
              </div>
              <div className="p-6">
                <h3 className="font-headline-md text-headline-md text-on-surface group-hover:text-court-white mb-3">Soutien Scolaire</h3>
                <p className="font-body-md text-body-md text-on-surface-variant group-hover:text-court-white/90">Programmes d'accompagnement éducatif pour assurer la réussite de nos athlètes au-delà du sport.</p>
              </div>
            </div>
          </div>
          <div className="mt-8 text-center md:hidden">
            <button onClick={() => handleTabClick('activites')} className="inline-flex items-center gap-2 text-primary-container font-label-md text-label-md cursor-pointer">
              Voir toutes les activités <span className="material-symbols-outlined">arrow_forward</span>
            </button>
          </div>
        </div>
      </section>

      {/* Sponsoring CTA Banner */}
      <section className="bg-primary-container text-court-white py-20 px-margin-mobile md:px-gutter text-center relative overflow-hidden">
        <div className="max-w-3xl mx-auto relative z-10">
          <h2 className="font-headline-xl text-headline-xl mb-6 uppercase">Devenez Acteur du Changement</h2>
          <p className="font-body-lg text-body-lg mb-10 opacity-90">Soutenez la jeunesse et associez votre image à un projet porteur de sens et de valeurs fortes. Découvrez nos offres de partenariat.</p>
          <button onClick={() => handleTabClick('sponsoring')} className="inline-block bg-court-white text-primary-container font-headline-sm text-headline-sm px-10 py-4 rounded hover:bg-surface-container-highest transition-colors uppercase tracking-wide cursor-pointer">
            Dossier Sponsoring
          </button>
        </div>
      </section>
    </>
  );
}

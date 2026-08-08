import React from 'react';
import { Tab } from '../types';

interface AcademyViewProps {
  setActiveTab: (tab: Tab) => void;
}

export default function AcademyView({ setActiveTab }: AcademyViewProps) {
  return (
    <>
      {/* Hero Banner */}
      <section className="relative h-[60vh] min-h-[400px] flex items-center justify-center overflow-hidden -mt-24 md:-mt-28">
        <div className="absolute inset-0 z-0">
          <div className="w-full h-full bg-cover bg-center" style={{ backgroundImage: "url('src/assets/images/accueil.jpeg?v=3')" }}></div>
          <div className="absolute inset-0 bg-overlay-dark"></div>
        </div>
        <div className="relative z-10 text-center px-margin-mobile md:px-gutter pt-24 md:pt-28">
          <h1 className="font-headline-xl text-headline-xl text-court-white mb-4 uppercase">L'Académie</h1>
          <p className="font-body-lg text-body-lg text-surface-container-high max-w-2xl mx-auto">
            Former les champions de demain sur et en dehors du terrain.
          </p>
        </div>
        {/* Bottom Wave */}
        <div className="wave-separator z-20">
          <svg data-name="Layer 1" preserveAspectRatio="none" viewBox="0 0 1200 120" xmlns="http://www.w3.org/2000/svg">
            <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V120H0V95.8C59.71,118.08,130.83,119.5,195.14,109.84,237.94,103.38,279.91,81.18,321.39,56.44Z" fill="#Fcf9f8"></path>
            <path d="M0,0V5.63C149.93,59,314.09,71.32,475.83,42.57c43-7.64,84.23-20.12,127.61-26.46,59-8.63,112.48,12.24,165.56,35.4C827.93,77.22,886,95.24,951.2,90c86.53-7,172.46-45.71,248.8-84.81V0Z" fill="#f5821f" opacity=".25"></path>
          </svg>
        </div>
      </section>

      {/* Qui sommes-nous */}
      <section className="py-section-gap px-margin-mobile md:px-gutter max-w-container-max mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-element-gap items-center">
          <div>
            <h2 className="font-headline-lg text-headline-lg text-on-secondary-fixed-variant mb-6 uppercase border-l-4 border-primary-container pl-4">Qui sommes-nous ?</h2>
            <p className="font-body-lg text-body-lg text-on-surface-variant mb-4">
              ARISE BASKETBALL ACADEMY est une institution dédiée à l'excellence sportive et au développement personnel des jeunes athlètes. Nous croyons fermement que le basketball est plus qu'un simple sport ; c'est une école de la vie qui enseigne la discipline, le travail d'équipe et la persévérance.
            </p>
            <p className="font-body-md text-body-md text-on-surface-variant mb-6">
              Fondée le 30 janvier 2022 avec la passion de transmettre, notre académie rassemble des coachs expérimentés et dévoués, prêts à accompagner chaque joueur vers son plein potentiel. Nous offrons un environnement structuré, sécurisant et stimulant où chaque talent peut s'épanouir.
            </p>
            <button className="inline-block bg-transparent border-2 border-on-secondary-fixed-variant text-on-secondary-fixed-variant font-headline-sm text-headline-sm px-8 py-3 rounded hover:bg-on-secondary-fixed-variant hover:text-court-white transition-colors cursor-pointer">
              Découvrir notre histoire
            </button>
          </div>
          <div className="relative h-[400px] rounded-lg overflow-hidden border border-outline-variant shadow-sm">
            <img className="w-full h-full object-cover" alt="A detailed photograph showing a diverse group of young basketball players and their coaches posing together in a modern indoor basketball court." src="src/assets/images/accueil.jpeg?v=3" />
          </div>
        </div>
      </section>

      {/* Vision */}
      <section className="relative bg-primary-container py-section-gap px-margin-mobile md:px-gutter mt-wave-height text-center overflow-hidden">
        <div className="wave-separator-top z-10">
          <svg data-name="Layer 1" preserveAspectRatio="none" viewBox="0 0 1200 120" xmlns="http://www.w3.org/2000/svg">
            <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V120H0V95.8C59.71,118.08,130.83,119.5,195.14,109.84,237.94,103.38,279.91,81.18,321.39,56.44Z" fill="#fcf9f8"></path>
          </svg>
        </div>
        <div className="max-w-4xl mx-auto relative z-20 pt-10">
          <h2 className="font-headline-lg text-headline-lg text-court-white mb-8 uppercase tracking-wide">Notre Vision</h2>
          <p className="font-body-lg text-body-lg text-on-primary font-semibold leading-relaxed text-2xl">
            "Devenir la référence régionale en matière de formation basketballistique, en créant une pépinière de talents reconnue pour son exigence technique et ses valeurs humaines."
          </p>
        </div>
        <div className="wave-separator z-10">
          <svg data-name="Layer 1" preserveAspectRatio="none" viewBox="0 0 1200 120" xmlns="http://www.w3.org/2000/svg">
            <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V120H0V95.8C59.71,118.08,130.83,119.5,195.14,109.84,237.94,103.38,279.91,81.18,321.39,56.44Z" fill="#fcf9f8"></path>
          </svg>
        </div>
      </section>

      {/* Mission Grid */}
      <section className="py-section-gap px-margin-mobile md:px-gutter max-w-container-max mx-auto" style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23f5821f' fill-opacity='0.05'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E\")" }}>
        <div className="text-center mb-12">
          <h2 className="font-headline-lg text-headline-lg text-on-secondary-fixed-variant uppercase">Notre Mission</h2>
          <div className="w-24 h-1 bg-primary-container mx-auto mt-4"></div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6">
          <div className="bg-surface-container-lowest border border-outline-variant p-6 rounded hover:bg-primary-fixed transition-colors duration-300 group shadow-sm text-center">
            <span className="material-symbols-outlined text-4xl text-primary-container group-hover:text-[#311400] mb-4">forum</span>
            <h3 className="font-headline-sm text-headline-sm text-on-secondary-fixed-variant mb-2">Communiquer</h3>
            <p className="font-body-md text-body-md text-on-surface-variant group-hover:text-on-surface">Transmettre la passion et les valeurs du sport.</p>
          </div>
          <div className="bg-surface-container-lowest border border-outline-variant p-6 rounded hover:bg-primary-fixed transition-colors duration-300 group shadow-sm text-center">
            <span className="material-symbols-outlined text-4xl text-primary-container group-hover:text-[#311400] mb-4">trending_up</span>
            <h3 className="font-headline-sm text-headline-sm text-on-secondary-fixed-variant mb-2">Enrichir</h3>
            <p className="font-body-md text-body-md text-on-surface-variant group-hover:text-on-surface">Développer les compétences techniques et tactiques.</p>
          </div>
          <div className="bg-surface-container-lowest border border-outline-variant p-6 rounded hover:bg-primary-fixed transition-colors duration-300 group shadow-sm text-center">
            <span className="material-symbols-outlined text-4xl text-primary-container group-hover:text-[#311400] mb-4">visibility</span>
            <h3 className="font-headline-sm text-headline-sm text-on-secondary-fixed-variant mb-2">Sensibiliser</h3>
            <p className="font-body-md text-body-md text-on-surface-variant group-hover:text-on-surface">Éveiller aux enjeux de la santé et du fair-play.</p>
          </div>
          <div className="bg-surface-container-lowest border border-outline-variant p-6 rounded hover:bg-primary-fixed transition-colors duration-300 group shadow-sm text-center">
            <span className="material-symbols-outlined text-4xl text-primary-container group-hover:text-[#311400] mb-4">volunteer_activism</span>
            <h3 className="font-headline-sm text-headline-sm text-on-secondary-fixed-variant mb-2">Contribuer</h3>
            <p className="font-body-md text-body-md text-on-surface-variant group-hover:text-on-surface">Participer activement à la vie communautaire.</p>
          </div>
          <div className="bg-surface-container-lowest border border-outline-variant p-6 rounded hover:bg-primary-fixed transition-colors duration-300 group shadow-sm text-center">
            <span className="material-symbols-outlined text-4xl text-primary-container group-hover:text-[#311400] mb-4">redeem</span>
            <h3 className="font-headline-sm text-headline-sm text-on-secondary-fixed-variant mb-2">Offrir</h3>
            <p className="font-body-md text-body-md text-on-surface-variant group-hover:text-on-surface">Donner des opportunités d'avenir par le sport.</p>
          </div>
        </div>
      </section>

      {/* Objectifs & Impact */}
      <section className="py-section-gap px-margin-mobile md:px-gutter max-w-container-max mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-section-gap">
          <div>
            <h2 className="font-headline-lg text-headline-lg text-on-secondary-fixed-variant mb-8 uppercase">Nos Objectifs</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="border-l-4 border-primary-container pl-4 py-2">
                <h4 className="font-headline-sm text-headline-sm text-on-background mb-1">Excellence Sportive</h4>
                <p className="font-body-md text-body-md text-on-surface-variant">Former des athlètes compétitifs de haut niveau.</p>
              </div>
              <div className="border-l-4 border-primary-container pl-4 py-2">
                <h4 className="font-headline-sm text-headline-sm text-on-background mb-1">Réussite Scolaire</h4>
                <p className="font-body-md text-body-md text-on-surface-variant">Assurer un suivi académique rigoureux.</p>
              </div>
              <div className="border-l-4 border-primary-container pl-4 py-2">
                <h4 className="font-headline-sm text-headline-sm text-on-background mb-1">Inclusion</h4>
                <p className="font-body-md text-body-md text-on-surface-variant">Rendre le basketball accessible à tous.</p>
              </div>
              <div className="border-l-4 border-primary-container pl-4 py-2">
                <h4 className="font-headline-sm text-headline-sm text-on-background mb-1">Rayonnement</h4>
                <p className="font-body-md text-body-md text-on-surface-variant">Participer aux tournois nationaux et internationaux.</p>
              </div>
            </div>
          </div>
          <div className="bg-[#001a40] p-8 rounded-lg text-center flex flex-col justify-center border-t-4 border-primary-container">
            <h2 className="font-headline-md text-headline-md text-court-white mb-6 uppercase">Impact à Moyen Terme</h2>
            <div className="flex justify-around items-center">
              <div>
                <span className="block font-stat-number text-stat-number text-primary-container mb-2">500+</span>
                <span className="font-label-md text-label-md text-surface-container uppercase tracking-widest">Jeunes formés</span>
              </div>
              <div className="w-px h-16 bg-surface-variant/30"></div>
              <div>
                <span className="block font-stat-number text-stat-number text-primary-container mb-2">30</span>
                <span className="font-label-md text-label-md text-surface-container uppercase tracking-widest">Partenariats</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Notre Cible */}
      <section className="py-section-gap px-margin-mobile md:px-gutter max-w-container-max mx-auto">
        <div className="relative mb-12 flex justify-center">
          <div className="bg-tertiary text-court-white py-3 px-10 rounded-full inline-block shadow-md">
            <h2 className="font-headline-lg text-headline-lg uppercase m-0">Notre Cible</h2>
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="group relative overflow-hidden rounded-lg border border-outline-variant bg-surface-container-lowest">
            <div className="h-40 overflow-hidden">
              <img className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" alt="Young children" src="src/assets/images/u9.jpeg?v=3" />
            </div>
            <div className="p-6">
              <h3 className="font-headline-sm text-headline-sm text-on-secondary-fixed-variant mb-2 group-hover:text-primary-container transition-colors">U9 - U11</h3>
              <p className="font-body-md text-body-md text-on-surface-variant">Initiation et découverte du basketball dans un cadre ludique.</p>
            </div>
          </div>
          <div className="group relative overflow-hidden rounded-lg border border-outline-variant bg-surface-container-lowest">
            <div className="h-40 overflow-hidden">
              <img className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" alt="Young teenagers" src="src/assets/images/u13-2.jpeg?v=3" />
            </div>
            <div className="p-6">
              <h3 className="font-headline-sm text-headline-sm text-on-secondary-fixed-variant mb-2 group-hover:text-primary-container transition-colors">U13 - U15</h3>
              <p className="font-body-md text-body-md text-on-surface-variant">Perfectionnement technique et premières compétitions régionales.</p>
            </div>
          </div>
          <div className="group relative overflow-hidden rounded-lg border border-outline-variant bg-surface-container-lowest">
            <div className="h-40 overflow-hidden">
              <img className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" alt="Older teenagers" src="src/assets/images/u17.jpeg?v=3" />
            </div>
            <div className="p-6">
              <h3 className="font-headline-sm text-headline-sm text-on-secondary-fixed-variant mb-2 group-hover:text-primary-container transition-colors">U17 - U20</h3>
              <p className="font-body-md text-body-md text-on-surface-variant">Compétition de haut niveau et préparation aux carrières sportives.</p>
            </div>
          </div>
          <div className="group relative overflow-hidden rounded-lg border border-outline-variant bg-surface-container-lowest">
            <div className="h-40 overflow-hidden">
              <img className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" alt="Young women playing" src="src/assets/images/u13.jpeg?v=3" />
            </div>
            <div className="p-6">
              <h3 className="font-headline-sm text-headline-sm text-on-secondary-fixed-variant mb-2 group-hover:text-primary-container transition-colors">Féminines</h3>
              <p className="font-body-md text-body-md text-on-surface-variant">Développement spécifique et promotion du basketball féminin à tous âges.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Nos Attentes (CTA Section) */}
      <section className="bg-[rgba(17,17,17,0.75)] py-section-gap px-margin-mobile md:px-gutter text-center relative mt-wave-height">
        <div className="wave-separator-top z-10">
          <svg data-name="Layer 1" preserveAspectRatio="none" viewBox="0 0 1200 120" xmlns="http://www.w3.org/2000/svg">
            <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V120H0V95.8C59.71,118.08,130.83,119.5,195.14,109.84,237.94,103.38,279.91,81.18,321.39,56.44Z" fill="#fcf9f8"></path>
          </svg>
        </div>
        <div className="max-w-3xl mx-auto relative z-20 pt-10 pb-10">
          <h2 className="font-headline-lg text-headline-lg text-court-white mb-6 uppercase">Nos Attentes</h2>
          <p className="font-body-lg text-body-lg text-surface-container-high mb-8">
            Nous recherchons des partenaires engagés, prêts à investir dans la jeunesse et le sport. Votre soutien est crucial pour financer nos équipements, nos déplacements et nos programmes éducatifs. Ensemble, construisons l'avenir.
          </p>
          <button className="bg-primary-container text-court-white font-headline-md text-headline-md px-10 py-4 rounded hover:bg-primary-fixed hover:text-on-primary-fixed transition-colors shadow-lg cursor-pointer">
            Rejoindre le Mouvement
          </button>
        </div>
      </section>
    </>
  );
}

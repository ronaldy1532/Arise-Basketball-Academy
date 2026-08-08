import React from 'react';
import { Tab } from '../types';

interface ActivitiesViewProps {
  setActiveTab: (tab: Tab) => void;
}

export default function ActivitiesView({ setActiveTab }: ActivitiesViewProps) {
  return (
    <>
      {/* Hero Banner */}
      <header className="relative w-full h-[50vh] min-h-[400px] flex items-center justify-center bg-secondary pb-wave-height -mt-24 md:-mt-28">
        <div className="absolute inset-0 z-0">
          <img className="w-full h-full object-cover object-center" alt="A low angle, close-up photograph of a professional basketball resting on a polished, light-wood basketball court floor." src="src/assets/images/activite.jpeg?v=3" />
          <div className="absolute inset-0 bg-overlay-dark"></div>
        </div>
        <div className="relative z-10 text-center px-margin-mobile md:px-gutter max-w-container-max mx-auto w-full pt-24 md:pt-28">
          <h1 className="font-headline-xl text-headline-xl text-court-white mb-4 uppercase">Activités & Programmes</h1>
          <p className="font-body-lg text-body-lg text-court-white/90 max-w-2xl mx-auto">
            Découvrez nos programmes d'entraînement intensifs, nos initiatives citoyennes et nos événements phares conçus pour développer les champions de demain sur et en dehors du terrain.
          </p>
        </div>
        {/* Orange Wave Separator Bottom */}
        <div className="wave-separator">
          <svg data-name="Layer 1" preserveAspectRatio="none" viewBox="0 0 1200 120" xmlns="http://www.w3.org/2000/svg">
            <path d="M985.66,92.83C906.67,72,823.78,31,743.84,14.19c-82.26-17.34-168.06-16.33-250.45.39-57.84,11.73-114,31.07-172,41.86A600.21,600.21,0,0,1,0,27.35V120H1200V95.8C1132.19,118.92,1055.71,111.31,985.66,92.83Z" fill="#fcf9f8"></path>
          </svg>
        </div>
      </header>

      {/* Nos Programmes Principaux (Bento Grid) */}
      <section className="py-section-gap px-margin-mobile md:px-gutter bg-background relative z-10">
        <div className="max-w-container-max mx-auto">
          <div className="text-center mb-element-gap">
            <h2 className="font-headline-lg text-headline-lg text-on-background uppercase">Nos Programmes</h2>
            <div className="w-24 h-1 bg-primary-container mx-auto mt-4"></div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-gutter auto-rows-[250px]">
            {/* Formation - Large Card */}
            <div className="md:col-span-2 md:row-span-2 relative group overflow-hidden rounded bg-secondary border border-outline-variant hover:border-primary-container transition-colors">
              <img alt="Formation Basket" className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" src="src/assets/images/formation.jpeg?v=3" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent"></div>
              <div className="absolute bottom-0 left-0 w-full p-6 text-left">
                <span className="inline-block px-3 py-1 bg-primary-container text-court-white font-label-md text-sm uppercase rounded-sm mb-3">Permanent</span>
                <h3 className="font-headline-md text-headline-md text-court-white mb-2 uppercase">Programme de Formation</h3>
                <p className="font-body-md text-court-white/80 line-clamp-2">Entraînements réguliers axés sur les fondamentaux, la tactique et le développement physique pour tous les niveaux.</p>
              </div>
            </div>
            {/* Stage National - Tall Card */}
            <div className="md:col-span-1 md:row-span-2 relative group overflow-hidden rounded bg-surface border border-outline-variant hover:border-primary-container transition-colors">
              <img alt="Stage National" className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" src="src/assets/images/soutien-scolaire.jpeg?v=3" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#001a40]/90 via-[#001a40]/40 to-transparent"></div>
              <div className="absolute bottom-0 left-0 w-full p-6 text-left">
                <span className="inline-block px-3 py-1 bg-secondary text-court-white font-label-md text-sm uppercase rounded-sm mb-3">Événement Annuel</span>
                <h3 className="font-headline-md text-headline-sm text-court-white mb-2 uppercase">Stage National</h3>
                <p className="font-body-md text-court-white/80 line-clamp-3">Notre événement phare rassemblant des athlètes de tout le pays pour une immersion totale dans le basketball de haut niveau.</p>
              </div>
            </div>
            {/* Citoyenneté */}
            <div className="md:col-span-1 md:row-span-1 relative group overflow-hidden rounded bg-surface border border-outline-variant p-6 flex flex-col justify-between hover:bg-surface-container transition-colors">
              <div className="text-primary-container mb-4">
                <span className="material-symbols-outlined" style={{ fontSize: '40px', fontVariationSettings: "'FILL' 1" }}>volunteer_activism</span>
              </div>
              <div>
                <h3 className="font-headline-sm text-headline-sm text-on-background mb-2 uppercase">Citoyenneté</h3>
                <p className="font-body-md text-on-surface-variant text-sm">Initiatives communautaires et actions sociales pour développer l'esprit d'équipe hors du terrain.</p>
              </div>
            </div>
            {/* Special Camp */}
            <div className="md:col-span-1 md:row-span-1 relative group overflow-hidden rounded bg-surface border border-outline-variant hover:border-primary-container transition-colors">
              <img alt="Special Camp" className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" src="src/assets/images/locaux.jpeg?v=3" />
              <div className="absolute inset-0 bg-black/60"></div>
              <div className="absolute inset-0 p-6 flex flex-col justify-end">
                <h3 className="font-headline-sm text-headline-sm text-court-white mb-2 uppercase">Special Camp</h3>
                <p className="font-body-md text-court-white/80 text-sm">Camps intensifs thématiques (shoot, meneurs, préparation physique) pendant les vacances scolaires.</p>
              </div>
            </div>
            {/* Portes Ouvertes */}
            <div className="md:col-span-1 md:row-span-1 md:col-start-3 relative group overflow-hidden rounded bg-primary text-court-white p-6 flex flex-col justify-between hover:bg-primary/90 transition-colors">
              <div className="text-[#ffdcc6] mb-4">
                <span className="material-symbols-outlined" style={{ fontSize: '40px', fontVariationSettings: "'FILL' 1" }}>meeting_room</span>
              </div>
              <div>
                <h3 className="font-headline-sm text-headline-sm mb-2 uppercase">Portes Ouvertes</h3>
                <p className="font-body-md text-court-white/80 text-sm">Venez découvrir nos installations, rencontrer les coachs et tester un entraînement gratuitement.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Programme par Tranche d'Âge */}
      <section className="py-section-gap px-margin-mobile md:px-gutter bg-surface-container-low relative">
        <div className="max-w-container-max mx-auto">
          <div className="text-center mb-element-gap">
            <h2 className="font-headline-lg text-headline-lg text-on-background uppercase">Parcours Athlétique</h2>
            <p className="font-body-md text-on-surface-variant max-w-2xl mx-auto mt-4">Une progression structurée adaptée au développement physique et technique de chaque âge.</p>
          </div>
          {/* Frise Chronologique */}
          <div className="relative mt-12">
            {/* Ligne de fond (Desktop) */}
            <div className="hidden md:block absolute top-1/2 left-0 w-full h-1 bg-outline-variant -translate-y-1/2 z-0"></div>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative z-10">
              {/* U8 */}
              <div className="bg-surface border border-outline-variant p-6 rounded text-center relative group hover:-translate-y-2 transition-transform duration-300">
                <div className="aspect-video mb-4 rounded overflow-hidden">
                  <img src="src/assets/images/huit.jpeg?v=3" alt="U8 Training" className="w-full h-full object-cover" />
                </div>
                <div className="w-16 h-16 bg-primary-container text-court-white rounded-full flex items-center justify-center font-headline-md mx-auto mb-4 border-4 border-surface shadow-sm">U8</div>
                <h3 className="font-headline-sm text-headline-sm text-on-background mb-2 uppercase">Moins de 8 ans</h3>
                <p className="font-body-md text-on-surface-variant text-sm">Éveil athlétique, motricité, découverte du ballon et jeu en équipe. Apprentissage ludique.</p>
              </div>
              {/* U12 */}
              <div className="bg-surface border border-outline-variant p-6 rounded text-center relative group hover:-translate-y-2 transition-transform duration-300">
                <div className="w-16 h-16 bg-secondary text-court-white rounded-full flex items-center justify-center font-headline-md mx-auto mb-4 border-4 border-surface shadow-sm">U12</div>
                <h3 className="font-headline-sm text-headline-sm text-on-background mb-2 uppercase">8 - 12 ans</h3>
                <p className="font-body-md text-on-surface-variant text-sm">Acquisition des fondamentaux individuels (dribble, passe, tir), règles du jeu et premiers matchs.</p>
              </div>
              {/* U15 */}
              <div className="bg-surface border border-outline-variant p-6 rounded text-center relative group hover:-translate-y-2 transition-transform duration-300">
                <div className="w-16 h-16 bg-secondary text-court-white rounded-full flex items-center justify-center font-headline-md mx-auto mb-4 border-4 border-surface shadow-sm">U15</div>
                <h3 className="font-headline-sm text-headline-sm text-on-background mb-2 uppercase">13 - 15 ans</h3>
                <p className="font-body-md text-on-surface-variant text-sm">Perfectionnement technique, introduction à la tactique collective et développement athlétique spécifique.</p>
              </div>
              {/* U16+ */}
              <div className="bg-surface border border-outline-variant p-6 rounded text-center relative group hover:-translate-y-2 transition-transform duration-300">
                <div className="w-16 h-16 bg-[#001a40] text-court-white rounded-full flex items-center justify-center font-headline-md mx-auto mb-4 border-4 border-surface shadow-sm">16+</div>
                <h3 className="font-headline-sm text-headline-sm text-on-background mb-2 uppercase">16 ans et plus</h3>
                <p className="font-body-md text-on-surface-variant text-sm">Compétition, spécialisation par poste, préparation physique intense et accompagnement vers le haut niveau.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Retour sur Stage National 2024 */}
      <section className="relative pt-section-gap pb-[140px] bg-secondary mt-wave-height">
        {/* Orange Wave Separator Top */}
        <div className="wave-separator-top">
          <svg data-name="Layer 1" preserveAspectRatio="none" viewBox="0 0 1200 120" xmlns="http://www.w3.org/2000/svg">
            <path d="M985.66,92.83C906.67,72,823.78,31,743.84,14.19c-82.26-17.34-168.06-16.33-250.45.39-57.84,11.73-114,31.07-172,41.86A600.21,600.21,0,0,1,0,27.35V120H1200V95.8C1132.19,118.92,1055.71,111.31,985.66,92.83Z" fill="#fcf9f8"></path>
          </svg>
        </div>
        <div className="max-w-container-max mx-auto px-margin-mobile md:px-gutter relative z-10 pt-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-gutter items-center">
            <div className="text-court-white">
              <span className="font-label-md text-[#ffdcc6] uppercase tracking-wider mb-2 block">Rétrospective</span>
              <h2 className="font-headline-lg text-headline-lg uppercase mb-6">Stage National 2024</h2>
              <p className="font-body-lg mb-8 text-court-white/90">
                La 2ème édition de notre Stage de Basketball a été un immense succès, rassemblant des jeunes talents passionnés pour des semaines d'entraînement intensif, de matchs compétitifs et d'apprentissage des valeurs du sport.
              </p>
              {/* Chiffres Clés */}
              <div className="grid grid-cols-3 gap-4 border-t border-court-white/20 pt-8">
                <div>
                  <div className="font-stat-number text-stat-number text-primary-container">20</div>
                  <div className="font-label-md text-sm uppercase text-court-white/80">Jours de stage</div>
                </div>
                <div>
                  <div className="font-stat-number text-stat-number text-primary-container">100</div>
                  <div className="font-label-md text-sm uppercase text-court-white/80">Athlètes</div>
                </div>
                <div>
                  <div className="font-stat-number text-stat-number text-primary-container">3000</div>
                  <div className="font-label-md text-sm uppercase text-court-white/80">Spectateurs</div>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="aspect-[4/3] rounded overflow-hidden border-2 border-primary-container relative z-10">
                <img alt="Stage National 2024" className="w-full h-full object-cover" src="src/assets/images/formation.jpeg?v=3" />
              </div>
              {/* Décoration graphique */}
              <div className="absolute -bottom-6 -right-6 w-full h-full border-2 border-outline-variant/30 rounded z-0 hidden md:block"></div>
            </div>
          </div>
        </div>
        {/* Orange Wave Separator Bottom for next section transition */}
        <div className="wave-separator">
          <svg data-name="Layer 1" preserveAspectRatio="none" viewBox="0 0 1200 120" xmlns="http://www.w3.org/2000/svg">
            <path d="M985.66,92.83C906.67,72,823.78,31,743.84,14.19c-82.26-17.34-168.06-16.33-250.45.39-57.84,11.73-114,31.07-172,41.86A600.21,600.21,0,0,1,0,27.35V120H1200V95.8C1132.19,118.92,1055.71,111.31,985.66,92.83Z" fill="#fcf9f8"></path>
          </svg>
        </div>
      </section>

      {/* Galerie Photos */}
      <section className="py-section-gap px-margin-mobile md:px-gutter bg-background relative z-10">
        <div className="max-w-container-max mx-auto">
          <div className="text-center mb-element-gap">
            <h2 className="font-headline-lg text-headline-lg text-on-background uppercase">Dans l'Action</h2>
            <div className="w-24 h-1 bg-primary-container mx-auto mt-4"></div>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 auto-rows-[200px]">
            <div className="col-span-2 row-span-2 rounded overflow-hidden">
              <img alt="Entraînement" className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" src="src/assets/images/accueil.jpeg?v=3" />
            </div>
            <div className="rounded overflow-hidden">
              <img className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" alt="Action shot" src="src/assets/images/shot.jpeg?v=3" />
            </div>
            <div className="rounded overflow-hidden">
              <img alt="Entraînement" className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" src="src/assets/images/entrainement.jpeg?v=3" />
            </div>
            <div className="col-span-2 md:col-span-1 row-span-2 rounded overflow-hidden">
              <img className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" alt="Coach instructing" src="src/assets/images/action1.jpeg?v=3" />
            </div>
            <div className="rounded overflow-hidden">
              <img className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" alt="Free throw focus" src="src/assets/images/locaux.jpeg?v=3" />
            </div>
            <div className="rounded overflow-hidden">
              <img alt="Entraînement" className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" src="src/assets/images/academy.jpeg?v=3" />
            </div>
            <div className="rounded overflow-hidden md:col-span-2">
              <img className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" alt="Team huddle" src="src/assets/images/header.jpeg?v=3" />
            </div>
          </div>
        </div>
      </section>

      {/* CTA Final */}
      <section className="py-section-gap px-margin-mobile md:px-gutter bg-surface-container text-center">
        <div className="max-w-3xl mx-auto bg-surface border border-outline-variant p-12 rounded shadow-sm">
          <h2 className="font-headline-lg text-headline-md text-on-background uppercase mb-4">Prêt à rejoindre l'académie ?</h2>
          <p className="font-body-md text-on-surface-variant mb-8">Inscrivez-vous à nos programmes ou contactez-nous pour plus d'informations sur nos prochaines sessions.</p>
          <button onClick={() => setActiveTab('contact')} className="inline-block bg-primary-container text-court-white font-headline-sm text-headline-sm px-8 py-4 rounded hover:bg-primary-container/90 transition-colors cursor-pointer">
            Nous contacter
          </button>
        </div>
      </section>
    </>
  );
}

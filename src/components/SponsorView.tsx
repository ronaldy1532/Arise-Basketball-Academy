import React from 'react';

export default function SponsorView() {
  return (
    <>
      {/* Hero Banner Sponsoring */}
      <section className="relative w-full h-[50vh] min-h-[400px] flex items-center justify-center bg-secondary pb-wave-height -mt-24 md:-mt-28">
        <div className="absolute inset-0 z-0">
          <img className="w-full h-full object-cover object-center opacity-40" alt="Deux jeunes joueurs de basketball se tenant par les épaules, regardant vers l'avenir, représentant l'esprit d'équipe et la jeunesse de l'académie." src="src/assets/images/soutenir.jpeg?v=3" />
          <div className="absolute inset-0 bg-overlay-dark"></div>
        </div>
        <div className="relative z-10 text-center px-margin-mobile md:px-gutter max-w-container-max mx-auto w-full pt-24 md:pt-28">
          <span className="font-label-md text-primary-container tracking-[0.2em] uppercase mb-2 block font-bold">Mécénat & Partenariat</span>
          <h1 className="font-headline-xl text-headline-xl text-court-white mb-4 uppercase text-shadow">Devenez Sponsor</h1>
          <p className="font-body-lg text-body-lg text-court-white/90 max-w-2xl mx-auto">
            Soutenez l'excellence sportive et l'éducation de la jeunesse. Associez votre image à des valeurs fortes de discipline, d'inclusion et de réussite.
          </p>
        </div>
        {/* Orange Wave Separator Bottom */}
        <div className="wave-separator z-20">
          <svg data-name="Layer 1" preserveAspectRatio="none" viewBox="0 0 1200 120" xmlns="http://www.w3.org/2000/svg">
            <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V120H0V95.8C59.71,118.08,130.83,119.5,195.14,109.84,237.94,103.38,279.91,81.18,321.39,56.44Z" fill="#fcf9f8"></path>
          </svg>
        </div>
      </section>

      {/* Introduction au Sponsoring */}
      <section className="py-section-gap px-margin-mobile md:px-gutter bg-background relative z-10">
        <div className="max-w-container-max mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="font-headline-lg text-headline-lg text-on-background uppercase mb-6">Pourquoi nous soutenir ?</h2>
              <div className="space-y-6">
                <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
                  L'Arise Basketball Academy n'est pas qu'un simple club sportif, c'est un projet citoyen. En nous rejoignant, vous participez activement à la formation des jeunes, à leur insertion sociale et à la promotion d'un mode de vie sain.
                </p>
                <div className="flex gap-4 items-start">
                  <div className="bg-primary-container text-court-white p-2 rounded-full shrink-0 mt-1">
                    <span className="material-symbols-outlined block" style={{ fontSize: '20px' }}>verified_user</span>
                  </div>
                  <div>
                    <h3 className="font-headline-sm text-headline-sm text-on-background mb-1 uppercase">Responsabilité Sociale (RSE)</h3>
                    <p className="font-body-sm text-on-surface-variant">Valorisez l'engagement citoyen de votre entreprise en soutenant la jeunesse locale.</p>
                  </div>
                </div>
                <div className="flex gap-4 items-start">
                  <div className="bg-primary-container text-court-white p-2 rounded-full shrink-0 mt-1">
                    <span className="material-symbols-outlined block" style={{ fontSize: '20px' }}>campaign</span>
                  </div>
                  <div>
                    <h3 className="font-headline-sm text-headline-sm text-on-background mb-1 uppercase">Visibilité Accrue</h3>
                    <p className="font-body-sm text-on-surface-variant">Bénéficiez d'une présence sur nos équipements, nos événements et nos plateformes digitales.</p>
                  </div>
                </div>
                <div className="flex gap-4 items-start">
                  <div className="bg-primary-container text-court-white p-2 rounded-full shrink-0 mt-1">
                    <span className="material-symbols-outlined block" style={{ fontSize: '20px' }}>groups</span>
                  </div>
                  <div>
                    <h3 className="font-headline-sm text-headline-sm text-on-background mb-1 uppercase">Réseautage</h3>
                    <p className="font-body-sm text-on-surface-variant">Intégrez une communauté de partenaires partageant les mêmes valeurs d'excellence.</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="relative rounded-lg overflow-hidden border-2 border-outline-variant shadow-lg">
              <img className="w-full h-auto object-cover" alt="Sponsor Logo Display on Jersey" src="src/assets/images/preuve.jpeg?v=3" />
            </div>
          </div>
        </div>
      </section>

      {/* Les Formules de Sponsoring (Pricing Cards) */}
      <section className="py-section-gap px-margin-mobile md:px-gutter bg-surface-container-low relative">
        <div className="max-w-container-max mx-auto">
          <div className="text-center mb-element-gap">
            <h2 className="font-headline-lg text-headline-lg text-on-background uppercase">Nos Formules</h2>
            <div className="w-24 h-1 bg-primary-container mx-auto mt-4"></div>
            <p className="font-body-md text-on-surface-variant mt-4 max-w-2xl mx-auto">Choisissez le niveau d'engagement qui correspond à vos objectifs de communication et à votre budget.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            
            {/* AMBASSADEUR */}
            <div className="bg-surface border border-outline-variant rounded-lg p-6 flex flex-col relative overflow-hidden group hover:border-[#1E3A8A] hover:shadow-md transition-all duration-300">
              <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                <span className="material-symbols-outlined" style={{ fontSize: '60px' }}>badge</span>
              </div>
              <h3 className="font-headline-md text-headline-md text-[#1E3A8A] mb-2 uppercase">Ambassadeur</h3>
              <div className="font-stat-number text-[32px] font-bold text-on-background mb-1">50 000+<span className="text-lg font-normal text-on-surface-variant"> FCFA</span></div>
              <p className="font-body-sm text-on-surface-variant mb-6 pb-6 border-b border-outline-variant">Le premier pas pour soutenir nos jeunes athlètes locaux.</p>
              
              <ul className="space-y-4 mb-8 flex-grow">
                <li className="flex items-start gap-3">
                  <span className="material-symbols-outlined text-[#1E3A8A] shrink-0 text-[20px]">check_circle</span>
                  <span className="font-body-sm text-on-background">Certificat de reconnaissance de l'académie</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="material-symbols-outlined text-[#1E3A8A] shrink-0 text-[20px]">check_circle</span>
                  <span className="font-body-sm text-on-background">Mention du nom sur notre site web (page Partenaires)</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="material-symbols-outlined text-[#1E3A8A] shrink-0 text-[20px]">check_circle</span>
                  <span className="font-body-sm text-on-background">Newsletter trimestrielle de l'académie</span>
                </li>
              </ul>
              <button className="w-full border-2 border-[#1E3A8A] text-[#1E3A8A] font-headline-sm text-sm py-3 rounded hover:bg-[#1E3A8A] hover:text-court-white transition-colors uppercase tracking-wide cursor-pointer">Nous Contacter</button>
            </div>

            {/* PARTENAIRE */}
            <div className="bg-surface border border-outline-variant rounded-lg p-6 flex flex-col relative overflow-hidden group hover:border-[#F5821F] hover:shadow-md transition-all duration-300">
              <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                <span className="material-symbols-outlined" style={{ fontSize: '60px' }}>handshake</span>
              </div>
              <h3 className="font-headline-md text-headline-md text-[#F5821F] mb-2 uppercase">Partenaire</h3>
              <div className="font-stat-number text-[32px] font-bold text-on-background mb-1">200 000+<span className="text-lg font-normal text-on-surface-variant"> FCFA</span></div>
              <p className="font-body-sm text-on-surface-variant mb-6 pb-6 border-b border-outline-variant">Gagnez en visibilité lors de nos événements réguliers.</p>
              
              <ul className="space-y-4 mb-8 flex-grow">
                <li className="flex items-start gap-3">
                  <span className="material-symbols-outlined text-[#F5821F] shrink-0 text-[20px]">check_circle</span>
                  <span className="font-body-sm text-on-background font-medium">Tous les avantages Ambassadeur</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="material-symbols-outlined text-[#F5821F] shrink-0 text-[20px]">check_circle</span>
                  <span className="font-body-sm text-on-background">Logo (petite taille) sur les bannières d'entraînement</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="material-symbols-outlined text-[#F5821F] shrink-0 text-[20px]">check_circle</span>
                  <span className="font-body-sm text-on-background">1 publication dédiée sur nos réseaux sociaux / an</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="material-symbols-outlined text-[#F5821F] shrink-0 text-[20px]">check_circle</span>
                  <span className="font-body-sm text-on-background">Invitations aux matchs amicaux locaux</span>
                </li>
              </ul>
              <button className="w-full border-2 border-[#F5821F] text-[#F5821F] font-headline-sm text-sm py-3 rounded hover:bg-[#F5821F] hover:text-court-white transition-colors uppercase tracking-wide cursor-pointer">Nous Contacter</button>
            </div>

            {/* GOLD SPONSOR (Highlighted) */}
            <div className="bg-[#001a40] border-2 border-[#F5821F] rounded-lg p-6 flex flex-col relative overflow-hidden group shadow-lg transform md:-translate-y-4">
              <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                <span className="material-symbols-outlined text-[#F5821F]" style={{ fontSize: '60px' }}>workspace_premium</span>
              </div>
              <div className="absolute top-0 left-1/2 -translate-x-1/2 bg-[#F5821F] text-court-white text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-b-md">Le plus populaire</div>
              
              <h3 className="font-headline-md text-headline-md text-court-white mb-2 uppercase mt-2">Gold Sponsor</h3>
              <div className="font-stat-number text-[32px] font-bold text-[#F5821F] mb-1">500 000+<span className="text-lg font-normal text-court-white/70"> FCFA</span></div>
              <p className="font-body-sm text-court-white/80 mb-6 pb-6 border-b border-court-white/20">Une présence marquante sur nos tenues officielles.</p>
              
              <ul className="space-y-4 mb-8 flex-grow">
                <li className="flex items-start gap-3">
                  <span className="material-symbols-outlined text-[#F5821F] shrink-0 text-[20px]">check_circle</span>
                  <span className="font-body-sm text-court-white font-medium">Tous les avantages Partenaire</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="material-symbols-outlined text-[#F5821F] shrink-0 text-[20px]">check_circle</span>
                  <span className="font-body-sm text-court-white">Logo (moyenne taille) sur les maillots de match</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="material-symbols-outlined text-[#F5821F] shrink-0 text-[20px]">check_circle</span>
                  <span className="font-body-sm text-court-white">Logo sur le photocall officiel des événements</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="material-symbols-outlined text-[#F5821F] shrink-0 text-[20px]">check_circle</span>
                  <span className="font-body-sm text-court-white">3 publications dédiées sur nos réseaux sociaux / an</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="material-symbols-outlined text-[#F5821F] shrink-0 text-[20px]">check_circle</span>
                  <span className="font-body-sm text-court-white">Remise de trophée lors du tournoi de fin d'année</span>
                </li>
              </ul>
              <button className="w-full bg-[#F5821F] text-court-white font-headline-sm text-sm py-3 rounded hover:bg-[#e0751a] transition-colors uppercase tracking-wide cursor-pointer border-2 border-[#F5821F]">Devenir Gold</button>
            </div>

            {/* MAJOR SPONSOR */}
            <div className="bg-surface border border-outline-variant rounded-lg p-6 flex flex-col relative overflow-hidden group hover:border-[#1E3A8A] hover:shadow-md transition-all duration-300">
              <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                <span className="material-symbols-outlined" style={{ fontSize: '60px' }}>stars</span>
              </div>
              <h3 className="font-headline-md text-headline-md text-[#1E3A8A] mb-2 uppercase">Major Sponsor</h3>
              <div className="font-stat-number text-[32px] font-bold text-on-background mb-1">Sur Mesure</div>
              <p className="font-body-sm text-on-surface-variant mb-6 pb-6 border-b border-outline-variant">Partenariat exclusif et visibilité maximale.</p>
              
              <ul className="space-y-4 mb-8 flex-grow">
                <li className="flex items-start gap-3">
                  <span className="material-symbols-outlined text-[#1E3A8A] shrink-0 text-[20px]">check_circle</span>
                  <span className="font-body-sm text-on-background font-medium">Tous les avantages Gold Sponsor</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="material-symbols-outlined text-[#1E3A8A] shrink-0 text-[20px]">check_circle</span>
                  <span className="font-body-sm text-on-background">Logo principal (face) sur tous les maillots (match & entraînement)</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="material-symbols-outlined text-[#1E3A8A] shrink-0 text-[20px]">check_circle</span>
                  <span className="font-body-sm text-on-background">Naming potentiel d'un événement (ex: Coupe [Sponsor])</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="material-symbols-outlined text-[#1E3A8A] shrink-0 text-[20px]">check_circle</span>
                  <span className="font-body-sm text-on-background">Activation marketing personnalisée lors des événements</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="material-symbols-outlined text-[#1E3A8A] shrink-0 text-[20px]">check_circle</span>
                  <span className="font-body-sm text-on-background">Exclusivité sectorielle garantie</span>
                </li>
              </ul>
              <button className="w-full border-2 border-[#1E3A8A] bg-[#1E3A8A] text-court-white font-headline-sm text-sm py-3 rounded hover:bg-[#152c6b] transition-colors uppercase tracking-wide cursor-pointer">Contact Exclusif</button>
            </div>

          </div>
        </div>
      </section>

      {/* Processus & Contact Section (Dark) */}
      <section className="relative pt-section-gap pb-[140px] bg-secondary mt-wave-height text-court-white">
        {/* Orange Wave Separator Top */}
        <div className="wave-separator-top">
          <svg data-name="Layer 1" preserveAspectRatio="none" viewBox="0 0 1200 120" xmlns="http://www.w3.org/2000/svg">
            <path d="M985.66,92.83C906.67,72,823.78,31,743.84,14.19c-82.26-17.34-168.06-16.33-250.45.39-57.84,11.73-114,31.07-172,41.86A600.21,600.21,0,0,1,0,27.35V120H1200V95.8C1132.19,118.92,1055.71,111.31,985.66,92.83Z" fill="#fcf9f8"></path>
          </svg>
        </div>
        <div className="max-w-container-max mx-auto px-margin-mobile md:px-gutter relative z-10 pt-10 text-center">
          <h2 className="font-headline-lg text-headline-lg uppercase mb-6">Comment procéder ?</h2>
          <p className="font-body-lg text-court-white/90 max-w-2xl mx-auto mb-12">
            Notre équipe est à votre disposition pour construire un partenariat gagnant-gagnant adapté à vos besoins.
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16 relative">
            {/* Connecting line for desktop */}
            <div className="hidden md:block absolute top-12 left-1/6 right-1/6 h-[2px] bg-primary-container/30 z-0"></div>
            
            <div className="relative z-10 flex flex-col items-center">
              <div className="w-24 h-24 rounded-full bg-[#001a40] border-4 border-primary-container flex items-center justify-center mb-6">
                <span className="material-symbols-outlined text-[40px] text-primary-container">mail</span>
              </div>
              <h3 className="font-headline-sm text-headline-sm uppercase mb-2">1. Contact</h3>
              <p className="font-body-md text-court-white/70">Envoyez-nous un message via le formulaire ou par email.</p>
            </div>
            
            <div className="relative z-10 flex flex-col items-center">
              <div className="w-24 h-24 rounded-full bg-[#001a40] border-4 border-primary-container flex items-center justify-center mb-6">
                <span className="material-symbols-outlined text-[40px] text-primary-container">handshake</span>
              </div>
              <h3 className="font-headline-sm text-headline-sm uppercase mb-2">2. Échange</h3>
              <p className="font-body-md text-court-white/70">Nous discutons de vos objectifs et de la formule la plus adaptée.</p>
            </div>
            
            <div className="relative z-10 flex flex-col items-center">
              <div className="w-24 h-24 rounded-full bg-[#001a40] border-4 border-primary-container flex items-center justify-center mb-6">
                <span className="material-symbols-outlined text-[40px] text-primary-container">contract</span>
              </div>
              <h3 className="font-headline-sm text-headline-sm uppercase mb-2">3. Convention</h3>
              <p className="font-body-md text-court-white/70">Signature de la convention de mécénat et lancement du partenariat.</p>
            </div>
          </div>

          <div className="bg-surface-container-low text-on-background p-8 rounded-lg max-w-3xl mx-auto border border-outline-variant text-left">
            <h3 className="font-headline-md text-headline-md text-[#1E3A8A] mb-4 uppercase text-center border-b border-outline-variant pb-4">Demande de Dossier Sponsoring</h3>
            <form className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
              <div className="flex flex-col gap-1">
                <label className="font-label-md text-sm text-on-surface-variant">Nom de l'entreprise *</label>
                <input type="text" className="border border-outline-variant rounded p-3 bg-surface focus:outline-none focus:border-primary-container" placeholder="Votre entreprise" />
              </div>
              <div className="flex flex-col gap-1">
                <label className="font-label-md text-sm text-on-surface-variant">Personne de contact *</label>
                <input type="text" className="border border-outline-variant rounded p-3 bg-surface focus:outline-none focus:border-primary-container" placeholder="Nom et Prénom" />
              </div>
              <div className="flex flex-col gap-1">
                <label className="font-label-md text-sm text-on-surface-variant">Email professionnel *</label>
                <input type="email" className="border border-outline-variant rounded p-3 bg-surface focus:outline-none focus:border-primary-container" placeholder="email@entreprise.com" />
              </div>
              <div className="flex flex-col gap-1">
                <label className="font-label-md text-sm text-on-surface-variant">Téléphone</label>
                <input type="tel" className="border border-outline-variant rounded p-3 bg-surface focus:outline-none focus:border-primary-container" placeholder="+XXX XX XX XX XX" />
              </div>
              <div className="md:col-span-2 flex flex-col gap-1">
                <label className="font-label-md text-sm text-on-surface-variant">Message (Optionnel)</label>
                <textarea className="border border-outline-variant rounded p-3 bg-surface focus:outline-none focus:border-primary-container h-24" placeholder="Précisez vos attentes ou la formule qui vous intéresse..."></textarea>
              </div>
              <div className="md:col-span-2 mt-4 text-center">
                <button type="button" className="bg-[#F5821F] text-court-white font-headline-sm text-sm px-10 py-4 rounded hover:bg-[#e0751a] transition-colors uppercase tracking-wide cursor-pointer w-full md:w-auto">
                  Envoyer la demande
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>
    </>
  );
}

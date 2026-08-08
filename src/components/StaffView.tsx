import React from 'react';

export default function StaffView() {
  return (
    <>
      {/* Banner */}
      <header className="relative w-full h-[500px] flex items-center justify-center bg-secondary pb-wave-height -mt-24 md:-mt-28">
        <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: "url('src/assets/images/academy.jpeg?v=3')" }}></div>
        <div className="absolute inset-0 bg-overlay-dark"></div>
        <div className="relative z-10 text-center px-margin-mobile pt-24 md:pt-28">
          <h1 className="font-headline-xl text-headline-xl text-court-white mb-4">L'ENCADREMENT TECHNIQUE</h1>
          <p className="font-body-lg text-body-lg text-court-white max-w-2xl mx-auto">Découvrez l'équipe passionnée et professionnelle qui accompagne nos athlètes au quotidien vers l'excellence.</p>
        </div>
        {/* Orange Wave Separator */}
        <svg className="absolute bottom-0 left-0 w-full h-[60px]" preserveAspectRatio="none" viewBox="0 0 1440 60" xmlns="http://www.w3.org/2000/svg">
          <path className="shape-fill" d="M0,60 L1440,60 L1440,30 Q1080,-10 720,30 Q360,70 0,30 Z"></path>
        </svg>
      </header>

      {/* Organigramme */}
      <section className="py-section-gap px-margin-mobile md:px-gutter max-w-container-max mx-auto">
        <div className="text-center mb-section-gap">
          <h2 className="font-headline-lg text-headline-lg text-primary mb-4">ORGANIGRAMME</h2>
          <p className="font-body-md text-body-md text-on-surface-variant">La structure de notre académie pour assurer un développement optimal.</p>
        </div>
        <div className="flex flex-col items-center space-y-element-gap">
          {/* President */}
          <div className="bg-primary-container text-on-primary p-6 rounded-lg text-center w-64 shadow-sm">
            <img src="src/assets/images/fondateur.jpeg?v=3" alt="Éric BINYIO" className="w-24 h-24 rounded-full mx-auto mb-4 object-cover border-2 border-court-white" />
            <h3 className="font-headline-md text-headline-md mb-2">Éric BINYIO</h3>
            <p className="font-label-md text-label-md uppercase tracking-wider">Président</p>
          </div>
          {/* Connector */}
          <div className="w-1 h-8 bg-outline-variant"></div>
          {/* Bureau */}
          <div className="flex space-x-gutter">
            <div className="bg-surface-container text-on-surface p-4 rounded text-center w-48 border border-outline-variant">
              <p className="font-label-md text-label-md font-bold">Membres du bureau</p>
            </div>
            <div className="bg-surface-container text-on-surface p-4 rounded text-center w-48 border border-outline-variant">
              <p className="font-label-md text-label-md font-bold">Assistant</p>
            </div>
          </div>
          {/* Connector */}
          <div className="w-1 h-8 bg-outline-variant"></div>
          {/* Poles */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-gutter w-full">
            <div className="bg-secondary text-[#ffffff] p-4 rounded text-center">
              <span className="material-symbols-outlined mb-2 text-2xl">sports_basketball</span>
              <p className="font-label-md text-label-md">Technique</p>
            </div>
            <div className="bg-surface-container text-on-surface p-4 rounded text-center border border-outline-variant">
              <span className="material-symbols-outlined mb-2 text-2xl">inventory_2</span>
              <p className="font-label-md text-label-md">Logistique</p>
            </div>
            <div className="bg-surface-container text-on-surface p-4 rounded text-center border border-outline-variant">
              <span className="material-symbols-outlined mb-2 text-2xl">campaign</span>
              <p className="font-label-md text-label-md">Communication</p>
            </div>
            <div className="bg-surface-container text-on-surface p-4 rounded text-center border border-outline-variant">
              <span className="material-symbols-outlined mb-2 text-2xl">admin_panel_settings</span>
              <p className="font-label-md text-label-md">Administratif</p>
            </div>
            <div className="bg-surface-container text-on-surface p-4 rounded text-center border border-outline-variant">
              <span className="material-symbols-outlined mb-2 text-2xl">handshake</span>
              <p className="font-label-md text-label-md">Partenaires</p>
            </div>
            <div className="bg-surface-container text-on-surface p-4 rounded text-center border border-outline-variant">
              <span className="material-symbols-outlined mb-2 text-2xl">storefront</span>
              <p className="font-label-md text-label-md">Sponsors</p>
            </div>
          </div>
        </div>
      </section>

      {/* Galerie Coaches */}
      <section className="py-section-gap px-margin-mobile md:px-gutter max-w-container-max mx-auto bg-surface-container-low rounded-xl">
        <div className="text-center mb-element-gap">
          <h2 className="font-headline-lg text-headline-lg text-secondary mb-4">NOS COACHS EN ACTION</h2>
          <p className="font-body-md text-body-md text-on-surface-variant">Des professionnels engagés sur le terrain.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter">
          <div className="rounded overflow-hidden shadow-sm group">
            <img className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300" alt="Coach instructing" src="src/assets/images/academy.jpeg?v=3" />
          </div>
          <div className="rounded overflow-hidden shadow-sm group">
            <img className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300" alt="Coach blowing whistle" src="src/assets/images/action1.jpeg?v=3" />
          </div>
          <div className="rounded overflow-hidden shadow-sm group">
            <img className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300" alt="Coach with clipboard" src="src/assets/images/action2.jpeg?v=3" />
          </div>
        </div>
      </section>

      {/* Valeurs */}
      <section className="py-section-gap px-margin-mobile md:px-gutter max-w-container-max mx-auto">
        <div className="text-center mb-section-gap">
          <h2 className="font-headline-lg text-headline-lg text-primary mb-4">NOS VALEURS</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter">
          <div className="text-center p-6 bg-surface border border-outline-variant rounded hover:border-primary transition-colors group">
            <span className="material-symbols-outlined text-5xl text-primary mb-4 group-hover:scale-110 transition-transform">gavel</span>
            <h3 className="font-headline-md text-headline-md mb-2">DISCIPLINE</h3>
            <p className="font-body-md text-body-md text-on-surface-variant">Rigueur et respect des règles pour forger le caractère sur et en dehors du terrain.</p>
          </div>
          <div className="text-center p-6 bg-surface border border-outline-variant rounded hover:border-primary transition-colors group">
            <span className="material-symbols-outlined text-5xl text-primary mb-4 group-hover:scale-110 transition-transform">school</span>
            <h3 className="font-headline-md text-headline-md mb-2">TRANSMISSION</h3>
            <p className="font-body-md text-body-md text-on-surface-variant">Partager l'expertise et la passion du basketball aux nouvelles générations.</p>
          </div>
          <div className="text-center p-6 bg-surface border border-outline-variant rounded hover:border-primary transition-colors group">
            <span className="material-symbols-outlined text-5xl text-primary mb-4 group-hover:scale-110 transition-transform">support_agent</span>
            <h3 className="font-headline-md text-headline-md mb-2">ACCOMPAGNEMENT</h3>
            <p className="font-body-md text-body-md text-on-surface-variant">Un suivi personnalisé pour chaque athlète dans son développement sportif et personnel.</p>
          </div>
        </div>
      </section>
    </>
  );
}

import React from 'react';
import { Facebook, Instagram } from 'lucide-react';

type ContactViewProps = {
  preFilledSubject: string;
  setPreFilledSubject: React.Dispatch<React.SetStateAction<string>>;
};

export default function ContactView({ preFilledSubject, setPreFilledSubject }: ContactViewProps) {
  return (
    <>
      {/* Banner */}
      <section className="w-full h-[40vh] min-h-[300px] relative flex items-center justify-center pb-wave-height -mt-24 md:-mt-28">
        <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: "url('src/assets/images/soutenir.jpeg?v=3')" }}></div>
        <div className="absolute inset-0 bg-overlay-dark"></div>
        <div className="relative z-20 text-center px-margin-mobile pt-24 md:pt-28">
          <h1 className="font-headline-xl text-headline-xl text-court-white">CONTACTEZ-NOUS</h1>
        </div>
        {/* Vague Orange */}
        <div className="wave-separator">
          <svg fill="none" preserveAspectRatio="none" viewBox="0 0 1440 60" xmlns="http://www.w3.org/2000/svg">
            <path d="M0,60 L1440,60 L1440,0 C1140,60 840,30 720,30 C600,30 300,60 0,0 L0,60 Z" fill="#F5821F"></path>
          </svg>
        </div>
      </section>

      {/* Main Content: Contact Form & Info */}
      <section className="max-w-container-max mx-auto px-margin-mobile md:px-gutter py-section-gap">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-section-gap">
          {/* Contact Form (Left) */}
          <div className="bg-surface-container-lowest border border-secondary p-8 rounded-lg shadow-sm">
            <h2 className="font-headline-lg text-headline-lg text-secondary mb-8">Envoyez un message</h2>
            <form className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block font-label-md text-label-md text-secondary mb-2" htmlFor="nom">Nom</label>
                  <input className="w-full border border-secondary rounded px-4 py-3 bg-court-white focus:border-primary-container focus:ring-1 focus:ring-primary-container transition-colors font-body-md" id="nom" placeholder="Votre nom" type="text" />
                </div>
                <div>
                  <label className="block font-label-md text-label-md text-secondary mb-2" htmlFor="email">Email</label>
                  <input className="w-full border border-secondary rounded px-4 py-3 bg-court-white focus:border-primary-container focus:ring-1 focus:ring-primary-container transition-colors font-body-md" id="email" placeholder="Votre email" type="email" />
                </div>
              </div>
              <div>
                <label className="block font-label-md text-label-md text-secondary mb-2" htmlFor="tel">Téléphone</label>
                <input className="w-full border border-secondary rounded px-4 py-3 bg-court-white focus:border-primary-container focus:ring-1 focus:ring-primary-container transition-colors font-body-md" id="tel" placeholder="Votre numéro" type="tel" />
              </div>
              <div>
                <label className="block font-label-md text-label-md text-secondary mb-2" htmlFor="sujet">Sujet</label>
                <select 
                  className="w-full border border-secondary rounded px-4 py-3 bg-court-white focus:border-primary-container focus:ring-1 focus:ring-primary-container transition-colors font-body-md text-on-surface-variant" 
                  id="sujet"
                  value={preFilledSubject || ""}
                  onChange={(e) => setPreFilledSubject?.(e.target.value)}
                >
                  <option value="">Sélectionnez un sujet</option>
                  <option value="Informations Générales">Informations Générales</option>
                  <option value="Inscription">Inscription</option>
                  <option value="Sponsoring">Sponsoring</option>
                  <option value="Autre">Autre</option>
                </select>
              </div>
              <div>
                <label className="block font-label-md text-label-md text-secondary mb-2" htmlFor="message">Message</label>
                <textarea className="w-full border border-secondary rounded px-4 py-3 bg-court-white focus:border-primary-container focus:ring-1 focus:ring-primary-container transition-colors font-body-md" id="message" placeholder="Comment pouvons-nous vous aider ?" rows={5}></textarea>
              </div>
              <button className="w-full bg-primary-container text-on-primary font-headline-sm text-headline-sm px-8 py-4 rounded hover:bg-primary transition-colors cursor-pointer" type="button">
                Envoyer le message
              </button>
            </form>
          </div>
          {/* Contact Info (Right) */}
          <div className="flex flex-col justify-center space-y-element-gap">
            <div>
              <h3 className="font-headline-md text-headline-md text-primary mb-6">Coordonnées</h3>
              <div className="space-y-4 font-body-lg text-on-surface-variant">
                <div className="flex items-start">
                  <span className="material-symbols-outlined text-primary-container mr-4 mt-1" style={{ fontVariationSettings: "'FILL' 1" }}>location_on</span>
                  <p>Gymnase du Lycée de la Révolution<br />Ouenzé, Brazzaville</p>
                </div>
                <div className="flex items-start">
                  <span className="material-symbols-outlined text-primary-container mr-4 mt-1" style={{ fontVariationSettings: "'FILL' 1" }}>call</span>
                  <div className="flex flex-col">
                    <p>06 617 83 53</p>
                    <p>06 517 57 57</p>
                    <p>05 722 11 11</p>
                  </div>
                </div>
                <div className="flex items-center">
                  <span className="material-symbols-outlined text-primary-container mr-4" style={{ fontVariationSettings: "'FILL' 1" }}>mail</span>
                  <p>contact@arisebasketball.com</p>
                </div>
              </div>
            </div>
            <div>
              <h3 className="font-headline-md text-headline-md text-primary mb-6">Suivez-nous</h3>
              <div className="flex space-x-4">
                <a className="w-12 h-12 rounded-full bg-primary-container flex items-center justify-center text-court-white hover:bg-primary transition-colors" href="https://facebook.com" target="_blank" rel="noopener noreferrer">
                  <Facebook size={24} />
                </a>
                <a className="w-12 h-12 rounded-full bg-primary-container flex items-center justify-center text-court-white hover:bg-primary transition-colors" href="https://instagram.com" target="_blank" rel="noopener noreferrer">
                  <Instagram size={24} />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="w-full h-96 bg-surface-container relative">
        <iframe
          title="Carte de l'académie"
          width="100%"
          height="100%"
          style={{ border: 0 }}
          loading="lazy"
          allowFullScreen
          referrerPolicy="no-referrer-when-downgrade"
          src="https://maps.google.com/maps?q=-4.244167,15.290000&t=&z=15&ie=UTF8&iwloc=&output=embed"
        ></iframe>
      </section>

      {/* Mini CTA Sponsoring */}
      <section className="bg-secondary relative py-16 px-margin-mobile">
        <div className="wave-separator-top">
          <svg fill="none" preserveAspectRatio="none" viewBox="0 0 1440 60" xmlns="http://www.w3.org/2000/svg">
            <path d="M0,60 L1440,60 L1440,0 C1140,60 840,30 720,30 C600,30 300,60 0,0 L0,60 Z" fill="#F5821F"></path>
          </svg>
        </div>
        <div className="max-w-container-max mx-auto text-center pt-8">
          <h2 className="font-headline-lg text-headline-lg text-court-white mb-4">Soutenez L'Académie</h2>
          <p className="font-body-lg text-secondary-fixed-dim mb-8 max-w-2xl mx-auto">Découvrez comment vous pouvez faire la différence en devenant partenaire de notre programme de développement athlétique.</p>
          <a className="inline-block border-2 border-primary-container text-primary-container font-headline-sm text-headline-sm px-8 py-3 rounded hover:bg-primary-container hover:text-court-white transition-colors cursor-pointer" href="#">
            Dossier Sponsoring
          </a>
        </div>
      </section>
    </>
  );
}

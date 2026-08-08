import React, { useState } from 'react';

export default function InscriptionView() {
  const [formData, setFormData] = useState({
    prenom: '',
    nom: '',
    dateNaissance: '',
    email: '',
    telephone: '',
    niveau: 'debutant',
    message: ''
  });

  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real app, send data to the server
    console.log('Inscription data:', formData);
    setIsSubmitted(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="animate-in fade-in duration-500">
      {/* Header Section */}
      <section className="bg-primary-container text-court-white py-20 px-margin-mobile md:px-gutter text-center relative overflow-hidden -mt-24 md:-mt-28 pt-32">
        <div className="absolute inset-0 bg-overlay-dark opacity-30 z-0"></div>
        <div className="relative z-10 max-w-container-max mx-auto">
          <h1 className="font-headline-xl text-headline-xl mb-4">Rejoindre l'Académie</h1>
          <p className="font-body-lg text-body-lg opacity-90 max-w-2xl mx-auto">
            Inscris-toi dès maintenant pour intégrer Arise Basketball Academy et développer ton potentiel.
          </p>
        </div>
      </section>

      {/* Form Section */}
      <section className="py-section-gap px-margin-mobile md:px-gutter max-w-3xl mx-auto">
        {isSubmitted ? (
          <div className="bg-surface border border-outline-variant rounded p-8 text-center shadow-sm">
            <div className="w-16 h-16 bg-[#e6f4ea] text-[#137333] rounded-full flex items-center justify-center mx-auto mb-6">
              <span className="material-symbols-outlined text-[32px]">check_circle</span>
            </div>
            <h2 className="font-headline-md text-headline-md text-[#294678] mb-4">Inscription réussie !</h2>
            <p className="font-body-md text-body-md text-on-surface-variant mb-6">
              Merci pour ton inscription. Notre équipe va examiner ta candidature et te contactera très prochainement pour te donner toutes les informations nécessaires (horaires, équipements, tarifs).
            </p>
            <button 
              onClick={() => {
                setIsSubmitted(false);
                setFormData({ prenom: '', nom: '', dateNaissance: '', email: '', telephone: '', niveau: 'debutant', message: '' });
              }}
              className="bg-primary-container text-court-white font-label-md text-label-md px-6 py-3 rounded hover:bg-primary-container/90 transition-colors cursor-pointer"
            >
              Faire une autre inscription
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="bg-surface border border-outline-variant rounded p-8 shadow-sm">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              <div>
                <label htmlFor="prenom" className="block font-label-md text-label-md text-on-surface mb-2">
                  Prénom <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  id="prenom"
                  name="prenom"
                  required
                  value={formData.prenom}
                  onChange={handleChange}
                  className="w-full bg-surface-container-lowest border border-outline rounded px-4 py-3 font-body-md text-body-md text-on-surface focus:border-primary-container focus:ring-1 focus:ring-primary-container outline-none transition-colors"
                  placeholder="Ton prénom"
                />
              </div>
              <div>
                <label htmlFor="nom" className="block font-label-md text-label-md text-on-surface mb-2">
                  Nom <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  id="nom"
                  name="nom"
                  required
                  value={formData.nom}
                  onChange={handleChange}
                  className="w-full bg-surface-container-lowest border border-outline rounded px-4 py-3 font-body-md text-body-md text-on-surface focus:border-primary-container focus:ring-1 focus:ring-primary-container outline-none transition-colors"
                  placeholder="Ton nom de famille"
                />
              </div>
            </div>

            <div className="mb-6">
              <label htmlFor="dateNaissance" className="block font-label-md text-label-md text-on-surface mb-2">
                Date de naissance <span className="text-red-500">*</span>
              </label>
              <input
                type="date"
                id="dateNaissance"
                name="dateNaissance"
                required
                value={formData.dateNaissance}
                onChange={handleChange}
                className="w-full bg-surface-container-lowest border border-outline rounded px-4 py-3 font-body-md text-body-md text-on-surface focus:border-primary-container focus:ring-1 focus:ring-primary-container outline-none transition-colors"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              <div>
                <label htmlFor="email" className="block font-label-md text-label-md text-on-surface mb-2">
                  Adresse e-mail <span className="text-red-500">*</span>
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full bg-surface-container-lowest border border-outline rounded px-4 py-3 font-body-md text-body-md text-on-surface focus:border-primary-container focus:ring-1 focus:ring-primary-container outline-none transition-colors"
                  placeholder="ton.email@exemple.com"
                />
              </div>
              <div>
                <label htmlFor="telephone" className="block font-label-md text-label-md text-on-surface mb-2">
                  Numéro de téléphone <span className="text-red-500">*</span>
                </label>
                <input
                  type="tel"
                  id="telephone"
                  name="telephone"
                  required
                  value={formData.telephone}
                  onChange={handleChange}
                  className="w-full bg-surface-container-lowest border border-outline rounded px-4 py-3 font-body-md text-body-md text-on-surface focus:border-primary-container focus:ring-1 focus:ring-primary-container outline-none transition-colors"
                  placeholder="+33 6 12 34 56 78"
                />
              </div>
            </div>

            <div className="mb-6">
              <label htmlFor="niveau" className="block font-label-md text-label-md text-on-surface mb-2">
                Niveau de basket <span className="text-red-500">*</span>
              </label>
              <select
                id="niveau"
                name="niveau"
                required
                value={formData.niveau}
                onChange={handleChange}
                className="w-full bg-surface-container-lowest border border-outline rounded px-4 py-3 font-body-md text-body-md text-on-surface focus:border-primary-container focus:ring-1 focus:ring-primary-container outline-none transition-colors"
              >
                <option value="debutant">Débutant (Aucune expérience en club)</option>
                <option value="intermediaire">Intermédiaire (1 à 3 ans de pratique)</option>
                <option value="avance">Avancé (Plus de 3 ans de pratique ou compétition)</option>
              </select>
            </div>

            <div className="mb-8">
              <label htmlFor="message" className="block font-label-md text-label-md text-on-surface mb-2">
                Informations complémentaires (Taille, objectifs, etc.)
              </label>
              <textarea
                id="message"
                name="message"
                rows={4}
                value={formData.message}
                onChange={handleChange}
                className="w-full bg-surface-container-lowest border border-outline rounded px-4 py-3 font-body-md text-body-md text-on-surface focus:border-primary-container focus:ring-1 focus:ring-primary-container outline-none transition-colors resize-none"
                placeholder="Parle-nous un peu de toi..."
              ></textarea>
            </div>

            <div className="flex justify-end">
              <button
                type="submit"
                className="w-full sm:w-auto bg-primary-container text-court-white font-headline-sm text-headline-sm px-8 py-3 rounded hover:bg-primary-container/90 transition-colors cursor-pointer"
              >
                Envoyer ma candidature
              </button>
            </div>
          </form>
        )}
      </section>
    </div>
  );
}

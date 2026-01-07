import { createContext, useContext, useState, useEffect, ReactNode } from "react";

type Language = "sr" | "en";

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const translations = {
  sr: {
    // Header
    "nav.about": "O Bolesti",
    "nav.statistics": "Statistika",
    "nav.symptoms": "Simptomi i Terapija",
    "nav.exercises": "Vežbe",
    "nav.studies": "Kliničke Studije",
    "nav.contact": "Kontakt",
    
    // Hero Section
    "hero.badge": "Podrška za pacijente sa multiplom sklerozom",
    "hero.title1": "Multipla Skleroza",
    "hero.title2": "Vodič za Pacijente u Srbiji",
    "hero.description": "Sveobuhvatan resurs sa informacijama o lekovima, prirodnim lekovima, vežbama i kliničkim studijama za osobe koje žive sa MS",
    "hero.button.symptoms": "Simptomi i Terapija",
    "hero.button.exercises": "Vežbe po EDSS Skali",
    "hero.stat.patients": "Pacijenata u Srbiji",
    "hero.stat.specialists": "Specijalista Neurologa",
    "hero.stat.newDiagnoses": "Novih Dijagnoza Godišnje",
    
    // About Section
    "about.title": "Razumevanje Multiple Skleroze",
    "about.description": "Osnovno znanje o bolesti pomaže pacijentima i njihovim porodicama da bolje razumeju stanje i aktivno učestvuju u lečenju.",
    "about.what.title": "Šta je Multipla Skleroza?",
    "about.what.description": "MS je hronična autoimuna bolest centralnog nervnog sistema. Imuni sistem napada mijelinski omotač koji štiti nervna vlakna, što dovodi do problema u komunikaciji između mozga i ostatka tela.",
    "about.how.title": "Kako Utiče na Telo?",
    "about.how.description": "Oštećenje mijelina uzrokuje različite simptome: probleme sa vidom, slabost mišića, poteškoće sa ravnotežom, umor, utrnulost i kognitivne probleme. Simptomi variraju od osobe do osobe.",
    "about.treatment.title": "Može li se Lečiti?",
    "about.treatment.description": "Iako trenutno ne postoji lek za MS, dostupni su lekovi koji modifikuju tok bolesti (DMT) i mogu značajno usporiti progresiju. Rana dijagnoza i lečenje su ključni za najbolje ishode.",
    "about.who.title": "Ko Oboleva od MS?",
    "about.who.description": "MS najčešće pogađa mlade odrasle osobe između 20 i 40 godina, a žene obolevaju 2-3 puta češće od muškaraca. Genetika i faktori okoline igraju ulogu u razvoju bolesti.",
    
    // Statistics Section
    "stats.title": "Statistika MS u Srbiji",
    "stats.description": "Podaci preuzeti iz Atlas of MS - najsveobuhvatnije svetske studije epidemiologije multiple skleroze",
    "stats.total": "Ukupno pacijenata",
    "stats.totalSubtext": "1 od 600 osoba u Srbiji",
    "stats.women": "Žena",
    "stats.womenSubtext": "MS češće pogađa žene",
    "stats.avgAge": "Prosečna starost dijagnoze",
    "stats.avgAgeSubtext": "godina",
    "stats.children": "Dece sa MS",
    "stats.childrenSubtext": "Mlađih od 18 godina",
    "stats.typesTitle": "Tipovi Multiple Skleroze u Srbiji",
    "stats.rrms": "Relapsno-Remitentna MS (RRMS)",
    "stats.rrmsDesc": "Najčešći oblik MS sa jasno definisanim atacima praćenim periodima oporavka",
    "stats.ppms": "Primarno Progresivna MS (PPMS)",
    "stats.ppmsDesc": "Postepeno pogoršanje neuroloških funkcija od početka bolesti",
    "stats.spms": "Sekundarno Progresivna MS (SPMS)",
    "stats.spmsDesc": "Razvija se kod pacijenata koji su prethodno imali RRMS",
    "stats.patients": "pacijenata",
    "stats.source": "Izvor:",
    "stats.sourceText": "Atlas of MS, Multiple Sclerosis International Federation (MSIF), 2020-2023. U Srbiji postoji 20 neurologa specijalizovanih za MS i 20 medicinskih sestara specijalizovanih za MS, što znači da 1 specijalista pokriva oko 599 pacijenata.",
    
    // Symptoms Section
    "symptoms.title": "Simptomi i Terapija",
    "symptoms.description": "Kompletan vodič kroz simptome MS sa dostupnim lekovima i prirodnim lekovima",
    "symptoms.tab.symptoms": "Simptomi",
    "symptoms.tab.dmt": "DMT Lekovi",
    "symptoms.selectSymptom": "Izaberite Simptom",
    "symptoms.medications": "Lekovi",
    "symptoms.naturalRemedies": "Prirodni Lekovi i Pristupi",
    "symptoms.dmtWarning": "DMT (Disease-Modifying Therapies) lekovi menjaju tok bolesti i smanjuju broj relapsa. Ovi lekovi se prepisuju od strane neurologa i zahtevaju redovan monitoring.",
    "symptoms.available": "Dostupno u Srbiji",
    "symptoms.notAvailable": "Nije dostupno",
    "symptoms.highEfficacy": "Visoka Efikasnost",
    "symptoms.goodEfficacy": "Dobra Efikasnost",
    "symptoms.moderateEfficacy": "Umerena Efikasnost",
    
    // Exercises Section
    "exercises.title": "Vežbe po EDSS Skali",
    "exercises.description": "EDSS (Expanded Disability Status Scale) je skala od 0 do 10 koja meri stepen invaliditeta. Izaberite vaš EDSS skor da biste videli preporučene vežbe.",
    "exercises.duration": "Trajanje:",
    "exercises.frequency": "Učestalost:",
    "exercises.videoResources": "Video resursi:",
    
    // Clinical Studies Section
    "studies.title": "Aktivne Kliničke Studije u Evropi",
    "studies.description": "Pregled trenutno aktivnih kliničkih ispitivanja za multiplu sklerozu. Kontaktirajte svog neurologa za više informacija o učešću.",
    "studies.phase": "Faza:",
    "studies.participants": "Učesnici:",
    "studies.countries": "Zemlje:",
    "studies.targetPopulation": "Ciljna populacija:",
    "studies.intervention": "Intervencija:",
    "studies.moreInfo": "Više Informacija",
    "studies.wantToParticipate": "Želite da Učestvujete u Studiji?",
    "studies.participateText": "Za učešće u kliničkim studijama, razgovarajte sa svojim neurologom o mogućnostima. Možete takođe pretražiti sve dostupne studije na ClinicalTrials.gov.",
    
    // Footer
    "footer.forPatients": "Za pacijente sa MS",
    "footer.description": "Informativni portal posvećen pacijentima sa multiplom sklerozom u Srbiji. Pružamo pouzdane informacije o lečenju, vežbama i podršci.",
    "footer.disclaimer": "Napomena:",
    "footer.disclaimerText": "Informacije na ovom sajtu su edukativne prirode i ne zamenjuju stručni medicinski savet. Uvek se konsultujte sa svojim lekarom.",
    "footer.usefulLinks": "Korisni Linkovi",
    "footer.emergencyContacts": "Hitni Kontakti",
    "footer.contactForm": "Kontakt forma",
    "footer.allRightsReserved": "Sva prava zadržana.",
    "footer.privacyPolicy": "Politika Privatnosti",
    "footer.termsOfService": "Uslovi Korišćenja",
    "footer.aboutDisease": "O Bolesti",
    "footer.therapy": "Terapija",
    
    // Cookie Consent
    "cookie.text": "Koristimo kolačiće za analizu saobraćaja i prikazivanje oglasa. Nastavkom korišćenja sajta prihvatate našu",
    "cookie.privacyPolicy": "Politiku privatnosti",
    "cookie.decline": "Odbij",
    "cookie.accept": "Prihvati",
    
    // Language
    "language.serbian": "Srpski",
    "language.english": "English",
  },
  en: {
    // Header
    "nav.about": "About MS",
    "nav.statistics": "Statistics",
    "nav.symptoms": "Symptoms & Treatment",
    "nav.exercises": "Exercises",
    "nav.studies": "Clinical Studies",
    "nav.contact": "Contact",
    
    // Hero Section
    "hero.badge": "Support for multiple sclerosis patients",
    "hero.title1": "Multiple Sclerosis",
    "hero.title2": "Patient Guide for Serbia",
    "hero.description": "Comprehensive resource with information about medications, natural remedies, exercises and clinical studies for people living with MS",
    "hero.button.symptoms": "Symptoms & Treatment",
    "hero.button.exercises": "Exercises by EDSS Scale",
    "hero.stat.patients": "Patients in Serbia",
    "hero.stat.specialists": "Neurology Specialists",
    "hero.stat.newDiagnoses": "New Diagnoses Yearly",
    
    // About Section
    "about.title": "Understanding Multiple Sclerosis",
    "about.description": "Basic knowledge about the disease helps patients and their families better understand the condition and actively participate in treatment.",
    "about.what.title": "What is Multiple Sclerosis?",
    "about.what.description": "MS is a chronic autoimmune disease of the central nervous system. The immune system attacks the myelin sheath that protects nerve fibers, leading to communication problems between the brain and the rest of the body.",
    "about.how.title": "How Does It Affect the Body?",
    "about.how.description": "Myelin damage causes various symptoms: vision problems, muscle weakness, balance difficulties, fatigue, numbness, and cognitive issues. Symptoms vary from person to person.",
    "about.treatment.title": "Can It Be Treated?",
    "about.treatment.description": "Although there is currently no cure for MS, disease-modifying therapies (DMT) are available and can significantly slow progression. Early diagnosis and treatment are key to the best outcomes.",
    "about.who.title": "Who Gets MS?",
    "about.who.description": "MS most commonly affects young adults between 20 and 40 years old, and women are 2-3 times more likely to develop it than men. Genetics and environmental factors play a role in disease development.",
    
    // Statistics Section
    "stats.title": "MS Statistics in Serbia",
    "stats.description": "Data from Atlas of MS - the world's most comprehensive study of multiple sclerosis epidemiology",
    "stats.total": "Total patients",
    "stats.totalSubtext": "1 in 600 people in Serbia",
    "stats.women": "Women",
    "stats.womenSubtext": "MS affects women more often",
    "stats.avgAge": "Average age at diagnosis",
    "stats.avgAgeSubtext": "years",
    "stats.children": "Children with MS",
    "stats.childrenSubtext": "Under 18 years old",
    "stats.typesTitle": "Types of Multiple Sclerosis in Serbia",
    "stats.rrms": "Relapsing-Remitting MS (RRMS)",
    "stats.rrmsDesc": "Most common form of MS with clearly defined attacks followed by recovery periods",
    "stats.ppms": "Primary Progressive MS (PPMS)",
    "stats.ppmsDesc": "Gradual worsening of neurological functions from disease onset",
    "stats.spms": "Secondary Progressive MS (SPMS)",
    "stats.spmsDesc": "Develops in patients who previously had RRMS",
    "stats.patients": "patients",
    "stats.source": "Source:",
    "stats.sourceText": "Atlas of MS, Multiple Sclerosis International Federation (MSIF), 2020-2023. Serbia has 20 MS-specialized neurologists and 20 MS-specialized nurses, meaning 1 specialist covers approximately 599 patients.",
    
    // Symptoms Section
    "symptoms.title": "Symptoms & Treatment",
    "symptoms.description": "Complete guide to MS symptoms with available medications and natural remedies",
    "symptoms.tab.symptoms": "Symptoms",
    "symptoms.tab.dmt": "DMT Medications",
    "symptoms.selectSymptom": "Select Symptom",
    "symptoms.medications": "Medications",
    "symptoms.naturalRemedies": "Natural Remedies & Approaches",
    "symptoms.dmtWarning": "DMT (Disease-Modifying Therapies) medications change the course of the disease and reduce relapses. These medications are prescribed by neurologists and require regular monitoring.",
    "symptoms.available": "Available in Serbia",
    "symptoms.notAvailable": "Not available",
    "symptoms.highEfficacy": "High Efficacy",
    "symptoms.goodEfficacy": "Good Efficacy",
    "symptoms.moderateEfficacy": "Moderate Efficacy",
    
    // Exercises Section
    "exercises.title": "Exercises by EDSS Scale",
    "exercises.description": "EDSS (Expanded Disability Status Scale) is a scale from 0 to 10 that measures disability level. Select your EDSS score to see recommended exercises.",
    "exercises.duration": "Duration:",
    "exercises.frequency": "Frequency:",
    "exercises.videoResources": "Video resources:",
    
    // Clinical Studies Section
    "studies.title": "Active Clinical Studies in Europe",
    "studies.description": "Overview of currently active clinical trials for multiple sclerosis. Contact your neurologist for more information about participation.",
    "studies.phase": "Phase:",
    "studies.participants": "Participants:",
    "studies.countries": "Countries:",
    "studies.targetPopulation": "Target population:",
    "studies.intervention": "Intervention:",
    "studies.moreInfo": "More Information",
    "studies.wantToParticipate": "Want to Participate in a Study?",
    "studies.participateText": "To participate in clinical studies, talk to your neurologist about options. You can also search all available studies on ClinicalTrials.gov.",
    
    // Footer
    "footer.forPatients": "For MS patients",
    "footer.description": "Information portal dedicated to multiple sclerosis patients in Serbia. We provide reliable information about treatment, exercises, and support.",
    "footer.disclaimer": "Disclaimer:",
    "footer.disclaimerText": "Information on this site is educational in nature and does not replace professional medical advice. Always consult with your doctor.",
    "footer.usefulLinks": "Useful Links",
    "footer.emergencyContacts": "Emergency Contacts",
    "footer.contactForm": "Contact form",
    "footer.allRightsReserved": "All rights reserved.",
    "footer.privacyPolicy": "Privacy Policy",
    "footer.termsOfService": "Terms of Service",
    "footer.aboutDisease": "About MS",
    "footer.therapy": "Therapy",
    
    // Cookie Consent
    "cookie.text": "We use cookies for traffic analysis and displaying ads. By continuing to use the site you accept our",
    "cookie.privacyPolicy": "Privacy Policy",
    "cookie.decline": "Decline",
    "cookie.accept": "Accept",
    
    // Language
    "language.serbian": "Srpski",
    "language.english": "English",
  },
};

export const LanguageProvider = ({ children }: { children: ReactNode }) => {
  const [language, setLanguageState] = useState<Language>(() => {
    const saved = localStorage.getItem("language");
    return (saved as Language) || "sr";
  });

  useEffect(() => {
    localStorage.setItem("language", language);
  }, [language]);

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
  };

  const t = (key: string): string => {
    return translations[language][key as keyof typeof translations.sr] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
};

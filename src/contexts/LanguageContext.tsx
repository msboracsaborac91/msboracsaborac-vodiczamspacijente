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
    
    // Symptoms data
    "symptom.fatigue.name": "Umor (Fatigue)",
    "symptom.fatigue.desc": "Jedan od najčešćih simptoma MS koji pogađa do 80% pacijenata",
    "symptom.spasticity.name": "Spasticitet",
    "symptom.spasticity.desc": "Ukočenost i grčevi mišića koji otežavaju kretanje",
    "symptom.pain.name": "Bol i Senzorni Poremećaji",
    "symptom.pain.desc": "Bolovi, utrnulost, peckanje i abnormalne senzacije",
    "symptom.bladder.name": "Problemi sa Mokrenjem",
    "symptom.bladder.desc": "Učestalo mokrenje, inkontinencija ili zadržavanje urina",
    "symptom.vision.name": "Problemi sa Vidom",
    "symptom.vision.desc": "Optički neuritis, dvoslike, zamagljen vid",
    "symptom.cognitive.name": "Kognitivni Problemi",
    "symptom.cognitive.desc": "Problemi sa pamćenjem, koncentracijom i procesiranjem informacija",
    "symptom.depression.name": "Depresija i Anksioznost",
    "symptom.depression.desc": "Promene raspoloženja česte kod pacijenata sa MS",
    "symptom.tremor.name": "Tremor i Problemi sa Koordinacijom",
    "symptom.tremor.desc": "Drhtanje, ataksija i problemi sa ravnotežom",
    "symptom.speech.name": "Problemi sa Govorom i Gutanjem",
    "symptom.speech.desc": "Dizartrija i disfagija",
    "symptom.sexual.name": "Seksualna Disfunkcija",
    "symptom.sexual.desc": "Erektilna disfunkcija, smanjen libido, problemi sa orgazmom",
    
    // Exercises Section
    "exercises.title": "Vežbe po EDSS Skali",
    "exercises.description": "EDSS (Expanded Disability Status Scale) je skala od 0 do 10 koja meri stepen invaliditeta. Izaberite vaš EDSS skor da biste videli preporučene vežbe.",
    "exercises.duration": "Trajanje:",
    "exercises.frequency": "Učestalost:",
    "exercises.videoResources": "Video resursi:",
    
    // EDSS Levels
    "edss.1.desc": "Minimalni neurološki znaci",
    "edss.1.mobility": "Puna pokretljivost, bez ograničenja",
    "edss.2.desc": "Blagi invaliditet u jednom funkcionalnom sistemu",
    "edss.2.mobility": "Puna pokretljivost, blage poteškoće",
    "edss.3.desc": "Umereni invaliditet, puna pokretljivost",
    "edss.3.mobility": "Može hodati bez pomoći, ali se primećuju problemi",
    "edss.4.desc": "Značajan invaliditet, može hodati bez odmora 500m",
    "edss.4.mobility": "Ograničena, ali još uvek može hodati samostalno",
    "edss.5.desc": "Može hodati 100-200m bez pomoći",
    "edss.5.mobility": "Potrebna pomoć za duže distance",
    "edss.6.desc": "Potrebna jednostrana ili obostrana pomoć za hodanje",
    "edss.6.mobility": "Korišćenje štapa, štaka ili hodalice",
    "edss.7.desc": "Korišćenje invalidskih kolica većinu dana",
    "edss.7.mobility": "Može da prelazi samostalno kratke distance u kolicima",
    "edss.8.desc": "Vezan za krevet ili invalidska kolica većinu dana",
    "edss.8.mobility": "Potrebna asistencija za većinu aktivnosti",
    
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
    "studies.activeRecruitment": "Aktivno regrutovanje",
    "studies.active": "Aktivno",
    "studies.completed": "Završena/Analiza rezultata",
    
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

    // Privacy Policy
    "privacy.backHome": "Nazad na početnu",
    "privacy.title": "Politika Privatnosti",
    "privacy.lastModified": "Datum poslednje izmene:",
    "privacy.intro.title": "1. Uvod",
    "privacy.intro.text": "MS Borac Saborac (\"mi\", \"nas\", \"naš\") posvećen je zaštiti vaše privatnosti. Ova Politika privatnosti objašnjava kako prikupljamo, koristimo i štitimo vaše podatke kada posetite naš veb sajt.",
    "privacy.dataCollected.title": "2. Podaci koje prikupljamo",
    "privacy.dataCollected.text": "Možemo prikupljati sledeće vrste podataka:",
    "privacy.dataCollected.auto": "Automatski prikupljeni podaci:",
    "privacy.dataCollected.autoDesc": "IP adresa, tip pretraživača, operativni sistem, stranice koje posećujete i vreme provedeno na sajtu.",
    "privacy.dataCollected.cookies": "Kolačići:",
    "privacy.dataCollected.cookiesDesc": "Koristimo kolačiće za poboljšanje korisničkog iskustva i analizu saobraćaja na sajtu.",
    "privacy.dataUsage.title": "3. Kako koristimo vaše podatke",
    "privacy.dataUsage.text": "Prikupljene podatke koristimo za:",
    "privacy.dataUsage.item1": "Poboljšanje sadržaja i funkcionalnosti sajta",
    "privacy.dataUsage.item2": "Analizu korišćenja sajta",
    "privacy.dataUsage.item3": "Prikazivanje relevantnih oglasa putem Google AdSense",
    "privacy.adsense.title": "4. Google AdSense i kolačići",
    "privacy.adsense.text": "Ovaj sajt koristi Google AdSense za prikazivanje oglasa. Google koristi kolačiće za prikazivanje oglasa na osnovu prethodnih poseta korisnika ovom ili drugim veb sajtovima. Korisnici mogu da isključe personalizovane oglase posetom",
    "privacy.adsense.link": "Google Ads podešavanja",
    "privacy.thirdParty.title": "5. Kolačići trećih strana",
    "privacy.thirdParty.text": "Naši reklamni partneri mogu koristiti kolačiće i veb signale na našem sajtu. Ovi kolačići omogućavaju reklamnim mrežama da prikazuju oglase prilagođene vašim interesovanjima.",
    "privacy.rights.title": "6. Vaša prava",
    "privacy.rights.text": "Imate pravo da:",
    "privacy.rights.item1": "Zatražite informacije o podacima koje imamo o vama",
    "privacy.rights.item2": "Zatražite brisanje vaših podataka",
    "privacy.rights.item3": "Isključite kolačiće putem podešavanja pretraživača",
    "privacy.rights.item4": "Odustanete od personalizovanih oglasa",
    "privacy.security.title": "7. Bezbednost podataka",
    "privacy.security.text": "Preduzimamo razumne mere za zaštitu vaših podataka od neovlašćenog pristupa, izmena, otkrivanja ili uništenja.",
    "privacy.medical.title": "8. Medicinski odricanje odgovornosti",
    "privacy.medical.text": "Informacije na ovom sajtu su edukativne prirode i ne predstavljaju medicinski savet. Uvek se konsultujte sa kvalifikovanim zdravstvenim radnikom pre donošenja odluka o vašem zdravlju. Ne preuzimamo odgovornost za radnje preduzete na osnovu informacija sa ovog sajta.",
    "privacy.contact.title": "9. Kontakt",
    "privacy.contact.text": "Za sva pitanja u vezi sa ovom Politikom privatnosti, možete nas kontaktirati putem",
    "privacy.contact.link": "MS Platforma Srbije kontakt forme",
    "privacy.changes.title": "10. Izmene politike",
    "privacy.changes.text": "Zadržavamo pravo da izmenimo ovu Politiku privatnosti u bilo kom trenutku. Sve izmene će biti objavljene na ovoj stranici sa ažuriranim datumom.",

    // Terms of Service
    "terms.title": "Uslovi Korišćenja",
    "terms.acceptance.title": "1. Prihvatanje uslova",
    "terms.acceptance.text": "Korišćenjem veb sajta MS Borac Saborac, prihvatate ove Uslove korišćenja u celosti. Ako se ne slažete sa bilo kojim delom ovih uslova, molimo vas da ne koristite naš sajt.",
    "terms.purpose.title": "2. Svrha sajta",
    "terms.purpose.text": "Ovaj sajt je informativni portal namenjen pacijentima sa multiplom sklerozom u Srbiji. Cilj nam je da pružimo edukativne informacije o bolesti, terapiji i načinima za poboljšanje kvaliteta života.",
    "terms.medical.title": "3. Medicinski odricanje odgovornosti",
    "terms.medical.important": "VAŽNO:",
    "terms.medical.text": "Sadržaj na ovom sajtu je isključivo informativne i edukativne prirode. Ne predstavlja medicinski savet, dijagnozu ili preporuku za lečenje.",
    "terms.medical.item1": "Uvek se konsultujte sa svojim lekarom pre nego što donesete bilo kakvu odluku o zdravlju",
    "terms.medical.item2": "Nikada ne zanemarujte profesionalni medicinski savet na osnovu informacija sa ovog sajta",
    "terms.medical.item3": "Ne odlažite traženje medicinske pomoći zbog nečega što ste pročitali ovde",
    "terms.medical.item4": "U hitnim slučajevima, odmah kontaktirajte hitnu medicinsku pomoć",
    "terms.ip.title": "4. Intelektualna svojina",
    "terms.ip.text": "Sav sadržaj na ovom sajtu, uključujući tekstove, grafiku, logotipe i slike, zaštićen je autorskim pravima. Neovlašćeno kopiranje ili distribucija sadržaja je zabranjena.",
    "terms.links.title": "5. Linkovi ka spoljnim sajtovima",
    "terms.links.text": "Naš sajt može sadržati linkove ka veb sajtovima trećih strana. Ne snosimo odgovornost za sadržaj, politiku privatnosti ili prakse tih sajtova. Pristupanje ovim sajtovima je na vašu sopstvenu odgovornost.",
    "terms.liability.title": "6. Ograničenje odgovornosti",
    "terms.liability.text": "U najvećoj meri dozvoljenoj zakonom, MS Borac Saborac neće biti odgovoran za bilo kakvu direktnu, indirektnu, slučajnu ili posledičnu štetu nastalu korišćenjem ovog sajta.",
    "terms.advertising.title": "7. Oglašavanje",
    "terms.advertising.text": "Ovaj sajt koristi Google AdSense za prikazivanje oglasa. Oglasi su odvojeni od edukativnog sadržaja i jasno su označeni. Prisustvo oglasa ne predstavlja naše odobravanje oglašenih proizvoda ili usluga.",
    "terms.changes.title": "8. Izmene sadržaja",
    "terms.changes.text": "Zadržavamo pravo da u bilo kom trenutku izmenimo, ažuriramo ili uklonimo sadržaj sa sajta bez prethodnog obaveštenja.",
    "terms.law.title": "9. Merodavno pravo",
    "terms.law.text": "Ovi Uslovi korišćenja su regulisani zakonima Republike Srbije. Svi sporovi koji proizilaze iz korišćenja ovog sajta rešavaće se pred nadležnim sudovima u Srbiji.",
    "terms.contact.title": "10. Kontakt",
    "terms.contact.text": "Za sva pitanja u vezi sa ovim Uslovima korišćenja, možete nas kontaktirati putem",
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
    
    // Symptoms data
    "symptom.fatigue.name": "Fatigue",
    "symptom.fatigue.desc": "One of the most common MS symptoms affecting up to 80% of patients",
    "symptom.spasticity.name": "Spasticity",
    "symptom.spasticity.desc": "Muscle stiffness and spasms that make movement difficult",
    "symptom.pain.name": "Pain & Sensory Disorders",
    "symptom.pain.desc": "Pain, numbness, tingling and abnormal sensations",
    "symptom.bladder.name": "Bladder Problems",
    "symptom.bladder.desc": "Frequent urination, incontinence or urinary retention",
    "symptom.vision.name": "Vision Problems",
    "symptom.vision.desc": "Optic neuritis, double vision, blurred vision",
    "symptom.cognitive.name": "Cognitive Problems",
    "symptom.cognitive.desc": "Problems with memory, concentration and information processing",
    "symptom.depression.name": "Depression & Anxiety",
    "symptom.depression.desc": "Mood changes common in MS patients",
    "symptom.tremor.name": "Tremor & Coordination Problems",
    "symptom.tremor.desc": "Shaking, ataxia and balance problems",
    "symptom.speech.name": "Speech & Swallowing Problems",
    "symptom.speech.desc": "Dysarthria and dysphagia",
    "symptom.sexual.name": "Sexual Dysfunction",
    "symptom.sexual.desc": "Erectile dysfunction, decreased libido, orgasm problems",
    
    // Exercises Section
    "exercises.title": "Exercises by EDSS Scale",
    "exercises.description": "EDSS (Expanded Disability Status Scale) is a scale from 0 to 10 that measures disability level. Select your EDSS score to see recommended exercises.",
    "exercises.duration": "Duration:",
    "exercises.frequency": "Frequency:",
    "exercises.videoResources": "Video resources:",
    
    // EDSS Levels
    "edss.1.desc": "Minimal neurological signs",
    "edss.1.mobility": "Full mobility, no limitations",
    "edss.2.desc": "Mild disability in one functional system",
    "edss.2.mobility": "Full mobility, slight difficulties",
    "edss.3.desc": "Moderate disability, full ambulation",
    "edss.3.mobility": "Can walk without aid, but problems are noticeable",
    "edss.4.desc": "Significant disability, can walk without rest 500m",
    "edss.4.mobility": "Limited, but can still walk independently",
    "edss.5.desc": "Can walk 100-200m without assistance",
    "edss.5.mobility": "Assistance needed for longer distances",
    "edss.6.desc": "Unilateral or bilateral assistance required for walking",
    "edss.6.mobility": "Uses cane, crutches or walker",
    "edss.7.desc": "Uses wheelchair most of the day",
    "edss.7.mobility": "Can independently cover short distances in wheelchair",
    "edss.8.desc": "Restricted to bed or wheelchair most of the day",
    "edss.8.mobility": "Assistance needed for most activities",
    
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
    "studies.activeRecruitment": "Actively recruiting",
    "studies.active": "Active",
    "studies.completed": "Completed/Analysis",
    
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

    // Privacy Policy
    "privacy.backHome": "Back to Home",
    "privacy.title": "Privacy Policy",
    "privacy.lastModified": "Last modified:",
    "privacy.intro.title": "1. Introduction",
    "privacy.intro.text": "MS Borac Saborac (\"we\", \"us\", \"our\") is committed to protecting your privacy. This Privacy Policy explains how we collect, use and protect your data when you visit our website.",
    "privacy.dataCollected.title": "2. Data We Collect",
    "privacy.dataCollected.text": "We may collect the following types of data:",
    "privacy.dataCollected.auto": "Automatically collected data:",
    "privacy.dataCollected.autoDesc": "IP address, browser type, operating system, pages visited and time spent on the site.",
    "privacy.dataCollected.cookies": "Cookies:",
    "privacy.dataCollected.cookiesDesc": "We use cookies to improve user experience and analyze site traffic.",
    "privacy.dataUsage.title": "3. How We Use Your Data",
    "privacy.dataUsage.text": "We use collected data to:",
    "privacy.dataUsage.item1": "Improve site content and functionality",
    "privacy.dataUsage.item2": "Analyze site usage",
    "privacy.dataUsage.item3": "Display relevant ads through Google AdSense",
    "privacy.adsense.title": "4. Google AdSense and Cookies",
    "privacy.adsense.text": "This site uses Google AdSense to display ads. Google uses cookies to display ads based on users' previous visits to this or other websites. Users can opt out of personalized ads by visiting",
    "privacy.adsense.link": "Google Ads Settings",
    "privacy.thirdParty.title": "5. Third-Party Cookies",
    "privacy.thirdParty.text": "Our advertising partners may use cookies and web beacons on our site. These cookies allow advertising networks to display ads tailored to your interests.",
    "privacy.rights.title": "6. Your Rights",
    "privacy.rights.text": "You have the right to:",
    "privacy.rights.item1": "Request information about the data we have about you",
    "privacy.rights.item2": "Request deletion of your data",
    "privacy.rights.item3": "Disable cookies through browser settings",
    "privacy.rights.item4": "Opt out of personalized ads",
    "privacy.security.title": "7. Data Security",
    "privacy.security.text": "We take reasonable measures to protect your data from unauthorized access, modification, disclosure or destruction.",
    "privacy.medical.title": "8. Medical Disclaimer",
    "privacy.medical.text": "Information on this site is educational in nature and does not constitute medical advice. Always consult a qualified healthcare professional before making decisions about your health. We are not responsible for actions taken based on information from this site.",
    "privacy.contact.title": "9. Contact",
    "privacy.contact.text": "For any questions regarding this Privacy Policy, you can contact us through",
    "privacy.contact.link": "MS Platform Serbia contact form",
    "privacy.changes.title": "10. Policy Changes",
    "privacy.changes.text": "We reserve the right to modify this Privacy Policy at any time. All changes will be posted on this page with an updated date.",

    // Terms of Service
    "terms.title": "Terms of Service",
    "terms.acceptance.title": "1. Acceptance of Terms",
    "terms.acceptance.text": "By using the MS Borac Saborac website, you accept these Terms of Service in full. If you disagree with any part of these terms, please do not use our site.",
    "terms.purpose.title": "2. Site Purpose",
    "terms.purpose.text": "This site is an informational portal intended for multiple sclerosis patients in Serbia. Our goal is to provide educational information about the disease, therapy and ways to improve quality of life.",
    "terms.medical.title": "3. Medical Disclaimer",
    "terms.medical.important": "IMPORTANT:",
    "terms.medical.text": "Content on this site is for informational and educational purposes only. It does not constitute medical advice, diagnosis or treatment recommendation.",
    "terms.medical.item1": "Always consult your doctor before making any health decisions",
    "terms.medical.item2": "Never disregard professional medical advice based on information from this site",
    "terms.medical.item3": "Do not delay seeking medical help because of something you read here",
    "terms.medical.item4": "In emergencies, contact emergency medical services immediately",
    "terms.ip.title": "4. Intellectual Property",
    "terms.ip.text": "All content on this site, including text, graphics, logos and images, is protected by copyright. Unauthorized copying or distribution of content is prohibited.",
    "terms.links.title": "5. Links to External Sites",
    "terms.links.text": "Our site may contain links to third-party websites. We are not responsible for the content, privacy policy or practices of those sites. Access to these sites is at your own risk.",
    "terms.liability.title": "6. Limitation of Liability",
    "terms.liability.text": "To the fullest extent permitted by law, MS Borac Saborac shall not be liable for any direct, indirect, incidental or consequential damages arising from the use of this site.",
    "terms.advertising.title": "7. Advertising",
    "terms.advertising.text": "This site uses Google AdSense to display ads. Ads are separate from educational content and are clearly marked. The presence of ads does not constitute our endorsement of advertised products or services.",
    "terms.changes.title": "8. Content Changes",
    "terms.changes.text": "We reserve the right to modify, update or remove content from the site at any time without prior notice.",
    "terms.law.title": "9. Governing Law",
    "terms.law.text": "These Terms of Service are governed by the laws of the Republic of Serbia. All disputes arising from the use of this site shall be resolved by the competent courts in Serbia.",
    "terms.contact.title": "10. Contact",
    "terms.contact.text": "For any questions regarding these Terms of Service, you can contact us through",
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

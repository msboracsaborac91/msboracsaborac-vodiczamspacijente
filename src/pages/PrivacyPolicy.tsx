import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";

const PrivacyPolicy = () => {
  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        <Link to="/">
          <Button variant="ghost" className="mb-6">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Nazad na početnu
          </Button>
        </Link>

        <h1 className="text-3xl font-bold text-foreground mb-8">Politika Privatnosti</h1>
        
        <div className="prose prose-slate max-w-none space-y-6 text-muted-foreground">
          <p className="text-sm">Datum poslednje izmene: {new Date().toLocaleDateString('sr-RS')}</p>

          <section className="space-y-4">
            <h2 className="text-xl font-semibold text-foreground">1. Uvod</h2>
            <p>
              MS Borac Saborac ("mi", "nas", "naš") posvećen je zaštiti vaše privatnosti. Ova Politika 
              privatnosti objašnjava kako prikupljamo, koristimo i štitimo vaše podatke kada posetite 
              naš veb sajt.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-xl font-semibold text-foreground">2. Podaci koje prikupljamo</h2>
            <p>Možemo prikupljati sledeće vrste podataka:</p>
            <ul className="list-disc pl-6 space-y-2">
              <li>
                <strong>Automatski prikupljeni podaci:</strong> IP adresa, tip pretraživača, operativni 
                sistem, stranice koje posećujete i vreme provedeno na sajtu.
              </li>
              <li>
                <strong>Kolačići:</strong> Koristimo kolačiće za poboljšanje korisničkog iskustva i 
                analizu saobraćaja na sajtu.
              </li>
            </ul>
          </section>

          <section className="space-y-4">
            <h2 className="text-xl font-semibold text-foreground">3. Kako koristimo vaše podatke</h2>
            <p>Prikupljene podatke koristimo za:</p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Poboljšanje sadržaja i funkcionalnosti sajta</li>
              <li>Analizu korišćenja sajta</li>
              <li>Prikazivanje relevantnih oglasa putem Google AdSense</li>
            </ul>
          </section>

          <section className="space-y-4">
            <h2 className="text-xl font-semibold text-foreground">4. Google AdSense i kolačići</h2>
            <p>
              Ovaj sajt koristi Google AdSense za prikazivanje oglasa. Google koristi kolačiće za 
              prikazivanje oglasa na osnovu prethodnih poseta korisnika ovom ili drugim veb sajtovima. 
              Korisnici mogu da isključe personalizovane oglase posetom{" "}
              <a 
                href="https://www.google.com/settings/ads" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-primary hover:underline"
              >
                Google Ads podešavanja
              </a>
              .
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-xl font-semibold text-foreground">5. Kolačići trećih strana</h2>
            <p>
              Naši reklamni partneri mogu koristiti kolačiće i veb signale na našem sajtu. 
              Ovi kolačići omogućavaju reklamnim mrežama da prikazuju oglase prilagođene vašim 
              interesovanjima.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-xl font-semibold text-foreground">6. Vaša prava</h2>
            <p>Imate pravo da:</p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Zatražite informacije o podacima koje imamo o vama</li>
              <li>Zatražite brisanje vaših podataka</li>
              <li>Isključite kolačiće putem podešavanja pretraživača</li>
              <li>Odustanete od personalizovanih oglasa</li>
            </ul>
          </section>

          <section className="space-y-4">
            <h2 className="text-xl font-semibold text-foreground">7. Bezbednost podataka</h2>
            <p>
              Preduzimamo razumne mere za zaštitu vaših podataka od neovlašćenog pristupa, izmena, 
              otkrivanja ili uništenja.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-xl font-semibold text-foreground">8. Medicinski odricanje odgovornosti</h2>
            <p>
              Informacije na ovom sajtu su edukativne prirode i ne predstavljaju medicinski savet. 
              Uvek se konsultujte sa kvalifikovanim zdravstvenim radnikom pre donošenja odluka o 
              vašem zdravlju. Ne preuzimamo odgovornost za radnje preduzete na osnovu informacija 
              sa ovog sajta.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-xl font-semibold text-foreground">9. Kontakt</h2>
            <p>
              Za sva pitanja u vezi sa ovom Politikom privatnosti, možete nas kontaktirati putem{" "}
              <a 
                href="https://msplatforma.org.rs/contact/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-primary hover:underline"
              >
                MS Platforma Srbije kontakt forme
              </a>
              .
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-xl font-semibold text-foreground">10. Izmene politike</h2>
            <p>
              Zadržavamo pravo da izmenimo ovu Politiku privatnosti u bilo kom trenutku. Sve izmene 
              će biti objavljene na ovoj stranici sa ažuriranim datumom.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
};

export default PrivacyPolicy;

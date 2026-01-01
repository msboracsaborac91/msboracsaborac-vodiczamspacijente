import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";

const TermsOfService = () => {
  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        <Link to="/">
          <Button variant="ghost" className="mb-6">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Nazad na početnu
          </Button>
        </Link>

        <h1 className="text-3xl font-bold text-foreground mb-8">Uslovi Korišćenja</h1>
        
        <div className="prose prose-slate max-w-none space-y-6 text-muted-foreground">
          <p className="text-sm">Datum poslednje izmene: {new Date().toLocaleDateString('sr-RS')}</p>

          <section className="space-y-4">
            <h2 className="text-xl font-semibold text-foreground">1. Prihvatanje uslova</h2>
            <p>
              Korišćenjem veb sajta MS Borac Saborac, prihvatate ove Uslove korišćenja u celosti. 
              Ako se ne slažete sa bilo kojim delom ovih uslova, molimo vas da ne koristite naš sajt.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-xl font-semibold text-foreground">2. Svrha sajta</h2>
            <p>
              Ovaj sajt je informativni portal namenjen pacijentima sa multiplom sklerozom u Srbiji. 
              Cilj nam je da pružimo edukativne informacije o bolesti, terapiji i načinima za 
              poboljšanje kvaliteta života.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-xl font-semibold text-foreground">3. Medicinski odricanje odgovornosti</h2>
            <p>
              <strong>VAŽNO:</strong> Sadržaj na ovom sajtu je isključivo informativne i edukativne 
              prirode. Ne predstavlja medicinski savet, dijagnozu ili preporuku za lečenje.
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Uvek se konsultujte sa svojim lekarom pre nego što donesete bilo kakvu odluku o zdravlju</li>
              <li>Nikada ne zanemarujte profesionalni medicinski savet na osnovu informacija sa ovog sajta</li>
              <li>Ne odlažite traženje medicinske pomoći zbog nečega što ste pročitali ovde</li>
              <li>U hitnim slučajevima, odmah kontaktirajte hitnu medicinsku pomoć</li>
            </ul>
          </section>

          <section className="space-y-4">
            <h2 className="text-xl font-semibold text-foreground">4. Intelektualna svojina</h2>
            <p>
              Sav sadržaj na ovom sajtu, uključujući tekstove, grafiku, logotipe i slike, zaštićen je 
              autorskim pravima. Neovlašćeno kopiranje ili distribucija sadržaja je zabranjena.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-xl font-semibold text-foreground">5. Linkovi ka spoljnim sajtovima</h2>
            <p>
              Naš sajt može sadržati linkove ka veb sajtovima trećih strana. Ne snosimo odgovornost 
              za sadržaj, politiku privatnosti ili prakse tih sajtova. Pristupanje ovim sajtovima je 
              na vašu sopstvenu odgovornost.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-xl font-semibold text-foreground">6. Ograničenje odgovornosti</h2>
            <p>
              U najvećoj meri dozvoljenoj zakonom, MS Borac Saborac neće biti odgovoran za bilo kakvu 
              direktnu, indirektnu, slučajnu ili posledičnu štetu nastalu korišćenjem ovog sajta.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-xl font-semibold text-foreground">7. Oglašavanje</h2>
            <p>
              Ovaj sajt koristi Google AdSense za prikazivanje oglasa. Oglasi su odvojeni od 
              edukativnog sadržaja i jasno su označeni. Prisustvo oglasa ne predstavlja naše 
              odobravanje oglašenih proizvoda ili usluga.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-xl font-semibold text-foreground">8. Izmene sadržaja</h2>
            <p>
              Zadržavamo pravo da u bilo kom trenutku izmenimo, ažuriramo ili uklonimo sadržaj sa 
              sajta bez prethodnog obaveštenja.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-xl font-semibold text-foreground">9. Merodavno pravo</h2>
            <p>
              Ovi Uslovi korišćenja su regulisani zakonima Republike Srbije. Svi sporovi koji proizilaze 
              iz korišćenja ovog sajta rešavaće se pred nadležnim sudovima u Srbiji.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-xl font-semibold text-foreground">10. Kontakt</h2>
            <p>
              Za sva pitanja u vezi sa ovim Uslovima korišćenja, možete nas kontaktirati putem{" "}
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
        </div>
      </div>
    </div>
  );
};

export default TermsOfService;

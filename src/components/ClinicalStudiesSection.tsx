import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ExternalLink, MapPin, Calendar, Users, FlaskConical } from "lucide-react";

interface ClinicalStudy {
  title: string;
  sponsor: string;
  phase: string;
  status: string;
  countries: string[];
  targetCondition: string;
  intervention: string;
  enrollment: string;
  startDate: string;
  description: string;
  link: string;
}

const clinicalStudies: ClinicalStudy[] = [
  {
    title: "OCTOPUS - Optimalna Platforma za Kliničke Studije Progresivne MS",
    sponsor: "MRC Clinical Trials Unit at UCL",
    phase: "Faza II/III",
    status: "Aktivno regrutovanje",
    countries: ["Velika Britanija", "Nemačka", "Italija", "Španija", "Francuska"],
    targetCondition: "Progresivna multipla skleroza (PPMS i SPMS)",
    intervention: "Višestruki eksperimentalni lekovi",
    enrollment: "Više od 1000 učesnika",
    startDate: "2023",
    description: "Revolucionarna multi-arm studija koja istovremeno testira više potencijalnih tretmana za progresivnu MS. Cilj je pronalaženje leka koji može usporiti ili zaustaviti progresiju invaliditeta.",
    link: "https://ms-octopus.mrcctu.ucl.ac.uk/",
  },
  {
    title: "SIZOMUS - Siponimod za Pedijatrijske Pacijente",
    sponsor: "Novartis",
    phase: "Faza III",
    status: "Aktivno regrutovanje",
    countries: ["Nemačka", "Francuska", "Italija", "Belgija", "Poljska"],
    targetCondition: "Pedijatrijska MS (10-17 godina)",
    intervention: "Siponimod (Mayzent)",
    enrollment: "60 učesnika",
    startDate: "2023",
    description: "Ispitivanje bezbednosti i efikasnosti siponimoda kod adolescenata sa relapsno-remitentnom multiplom sklerozom.",
    link: "https://clinicaltrials.gov/search?cond=Multiple%20Sclerosis&intr=Siponimod&age=child",
  },
  {
    title: "EVOLUTION RMS 1 & 2 - Evobrutinib",
    sponsor: "Merck KGaA",
    phase: "Faza III",
    status: "Aktivno",
    countries: ["Nemačka", "Francuska", "Španija", "Italija", "Češka", "Poljska", "Austrija"],
    targetCondition: "Relapsno-remitentna MS",
    intervention: "Evobrutinib (BTK inhibitor)",
    enrollment: "900+ učesnika po studiji",
    startDate: "2021",
    description: "Ispitivanje novog oralnog BTK inhibitora u poređenju sa teriflunomidom za lečenje RRMS. BTK inhibitori predstavljaju novu klasu lekova za MS.",
    link: "https://clinicaltrials.gov/search?cond=Multiple%20Sclerosis&intr=Evobrutinib",
  },
  {
    title: "GEMINI 1 & 2 - Fenebrutinib",
    sponsor: "Roche",
    phase: "Faza III",
    status: "Aktivno regrutovanje",
    countries: ["Nemačka", "Švajcarska", "Italija", "Španija", "Holandija", "Belgija"],
    targetCondition: "Relapsno-remitentna MS",
    intervention: "Fenebrutinib (BTK inhibitor)",
    enrollment: "1800+ učesnika ukupno",
    startDate: "2021",
    description: "Veliki program studija koji ispituje fenebrutinib, novi oralni BTK inhibitor, u poređenju sa teriflunomidom za RRMS.",
    link: "https://clinicaltrials.gov/search?cond=Multiple%20Sclerosis&intr=Fenebrutinib",
  },
  {
    title: "HERCULES - Tolebrutinib za PPMS",
    sponsor: "Sanofi",
    phase: "Faza III",
    status: "Aktivno",
    countries: ["Francuska", "Nemačka", "Italija", "Španija", "UK", "Holandija"],
    targetCondition: "Primarno progresivna MS (PPMS)",
    intervention: "Tolebrutinib (BTK inhibitor)",
    enrollment: "1100+ učesnika",
    startDate: "2021",
    description: "Ispitivanje tolebrutiniba za usporavanje progresije invaliditeta kod pacijenata sa primarno progresivnom MS.",
    link: "https://clinicaltrials.gov/search?cond=Primary%20Progressive%20Multiple%20Sclerosis&intr=Tolebrutinib",
  },
  {
    title: "PERSEUS - Tolebrutinib za SPMS",
    sponsor: "Sanofi",
    phase: "Faza III",
    status: "Aktivno",
    countries: ["Francuska", "Nemačka", "Italija", "Španija", "Poljska", "Češka"],
    targetCondition: "Sekundarno progresivna MS (SPMS)",
    intervention: "Tolebrutinib",
    enrollment: "1100+ učesnika",
    startDate: "2021",
    description: "Ispitivanje tolebrutiniba za lečenje sekundarno progresivne MS sa i bez aktivnosti bolesti.",
    link: "https://clinicaltrials.gov/search?cond=Secondary%20Progressive%20Multiple%20Sclerosis&intr=Tolebrutinib",
  },
  {
    title: "Studija Remyelinizacije sa Opicinumabom",
    sponsor: "Biogen",
    phase: "Faza II",
    status: "Završena/Analiza rezultata",
    countries: ["Nemačka", "UK", "Italija", "Španija", "Francuska"],
    targetCondition: "Relapsna MS",
    intervention: "Opicinumab (anti-LINGO-1)",
    enrollment: "400+ učesnika",
    startDate: "2020",
    description: "Ispitivanje leka koji potencijalno može promovisati remijelinizaciju - obnovu mijelinskog omotača nervnih vlakana.",
    link: "https://clinicaltrials.gov/search?cond=Multiple%20Sclerosis&intr=Opicinumab",
  },
  {
    title: "MS PATHS - Studija Progresije",
    sponsor: "Biogen",
    phase: "Observaciona",
    status: "Aktivno",
    countries: ["Nemačka", "UK", "Italija", "Holandija", "Belgija"],
    targetCondition: "Sve forme MS",
    intervention: "Praćenje progresije (bez intervencije)",
    enrollment: "10000+ učesnika",
    startDate: "2016",
    description: "Velika dugoročna observaciona studija koja prati progresiju bolesti i odgovor na lečenje kod pacijenata sa MS širom Evrope.",
    link: "https://clinicaltrials.gov/search?cond=Multiple%20Sclerosis&term=MS+PATHS",
  },
];

const ClinicalStudiesSection = () => {
  return (
    <section id="studije" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Aktivne Kliničke Studije u Evropi
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Pregled trenutno aktivnih kliničkih ispitivanja za multiplu sklerozu. 
            Kontaktirajte svog neurologa za više informacija o učešću.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {clinicalStudies.map((study, index) => (
            <Card key={index} className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex items-start justify-between gap-4">
                  <CardTitle className="text-lg leading-tight">{study.title}</CardTitle>
                  <Badge 
                    variant={study.status.includes("regrutovanje") ? "default" : "secondary"}
                    className="shrink-0"
                  >
                    {study.status}
                  </Badge>
                </div>
                <p className="text-sm text-muted-foreground">{study.sponsor}</p>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-sm text-foreground">{study.description}</p>

                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div className="flex items-center gap-2">
                    <FlaskConical className="h-4 w-4 text-primary" />
                    <span className="text-muted-foreground">Faza:</span>
                    <span className="font-medium">{study.phase}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Users className="h-4 w-4 text-primary" />
                    <span className="text-muted-foreground">Učesnici:</span>
                    <span className="font-medium">{study.enrollment}</span>
                  </div>
                </div>

                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <MapPin className="h-4 w-4 text-primary" />
                    <span className="text-sm text-muted-foreground">Zemlje:</span>
                  </div>
                  <div className="flex flex-wrap gap-1">
                    {study.countries.map((country, i) => (
                      <Badge key={i} variant="outline" className="text-xs">
                        {country}
                      </Badge>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t border-border flex flex-col sm:flex-row gap-3">
                  <div className="flex-1">
                    <p className="text-xs text-muted-foreground">
                      <span className="font-medium">Ciljna populacija:</span> {study.targetCondition}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      <span className="font-medium">Intervencija:</span> {study.intervention}
                    </p>
                  </div>
                  <Button variant="outline" size="sm" asChild className="shrink-0">
                    <a href={study.link} target="_blank" rel="noopener noreferrer">
                      <ExternalLink className="h-4 w-4 mr-2" />
                      Više Informacija
                    </a>
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <Card className="mt-8 bg-secondary/50 border-primary/20">
          <CardContent className="pt-6">
            <div className="flex flex-col md:flex-row items-center gap-4">
              <div className="flex-1">
                <h3 className="font-semibold text-foreground mb-2">Želite da Učestvujete u Studiji?</h3>
                <p className="text-sm text-muted-foreground">
                  Za učešće u kliničkim studijama, razgovarajte sa svojim neurologom o mogućnostima. 
                  Možete takođe pretražiti sve dostupne studije na ClinicalTrials.gov.
                </p>
              </div>
              <Button asChild>
                <a href="https://clinicaltrials.gov/search?cond=Multiple%20Sclerosis&aggFilters=status:rec,ages:adult&country=Europe" target="_blank" rel="noopener noreferrer">
                  <ExternalLink className="h-4 w-4 mr-2" />
                  ClinicalTrials.gov
                </a>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
};

export default ClinicalStudiesSection;

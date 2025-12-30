import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Pill, Leaf, AlertCircle } from "lucide-react";

interface Treatment {
  name: string;
  type: "lek" | "prirodni";
  description: string;
}

interface Symptom {
  name: string;
  description: string;
  medications: Treatment[];
  naturalRemedies: Treatment[];
}

const symptomsData: Symptom[] = [
  {
    name: "Umor (Fatigue)",
    description: "Jedan od najčešćih simptoma MS koji pogađa do 80% pacijenata",
    medications: [
      { name: "Amantadin", type: "lek", description: "Antivirusni lek koji pomaže kod umora" },
      { name: "Modafinil", type: "lek", description: "Stimulans za budnost" },
      { name: "Metilfenidat", type: "lek", description: "Psihostimulans" },
    ],
    naturalRemedies: [
      { name: "Ginseng", type: "prirodni", description: "Povećava energiju i smanjuje umor" },
      { name: "Koenzim Q10", type: "prirodni", description: "Poboljšava ćelijsku energiju" },
      { name: "Vitamin D", type: "prirodni", description: "Reguliše imuni sistem i energiju" },
      { name: "Omega-3 masne kiseline", type: "prirodni", description: "Smanjuje upalu i poboljšava energiju" },
      { name: "Aerobne vežbe", type: "prirodni", description: "Redovna fizička aktivnost" },
    ],
  },
  {
    name: "Spasticitet",
    description: "Ukočenost i grčevi mišića koji otežavaju kretanje",
    medications: [
      { name: "Baklofen", type: "lek", description: "Mišićni relaksant" },
      { name: "Tizanidin", type: "lek", description: "Centralni mišićni relaksant" },
      { name: "Botulinum toksin", type: "lek", description: "Injekcije za lokalizirani spasticitet" },
      { name: "Gabapentin", type: "lek", description: "Antikonvulziv sa efektom na mišiće" },
      { name: "Diazepam", type: "lek", description: "Benzodijazepin za akutne spazme" },
    ],
    naturalRemedies: [
      { name: "Istezanje i joga", type: "prirodni", description: "Svakodnevno rastezanje mišića" },
      { name: "Magnezijum", type: "prirodni", description: "Mineral za opuštanje mišića" },
      { name: "Akupunktura", type: "prirodni", description: "Tradicionalna kineska medicina" },
      { name: "Hidroterapija", type: "prirodni", description: "Vežbe u toploj vodi" },
      { name: "Masaža", type: "prirodni", description: "Terapeutska masaža za opuštanje" },
    ],
  },
  {
    name: "Bol i Senzorni Poremećaji",
    description: "Bolovi, utrnulost, peckanje i abnormalne senzacije",
    medications: [
      { name: "Gabapentin", type: "lek", description: "Za neuropatski bol" },
      { name: "Pregabalin", type: "lek", description: "Antikonvulziv za bol" },
      { name: "Duloksetin", type: "lek", description: "Antidepresiv sa analgetskim efektom" },
      { name: "Amitriptilin", type: "lek", description: "Triciklični antidepresiv za bol" },
      { name: "Karbamazepin", type: "lek", description: "Za trigeminalni bol" },
    ],
    naturalRemedies: [
      { name: "Alfa-lipoinska kiselina", type: "prirodni", description: "Antioksidant za nerve" },
      { name: "Kurkumin", type: "prirodni", description: "Prirodni antiinflamatorni agens" },
      { name: "CBD ulje", type: "prirodni", description: "Kanabidiol za bol" },
      { name: "TENS terapija", type: "prirodni", description: "Električna stimulacija" },
      { name: "Meditacija", type: "prirodni", description: "Mindfulness za kontrolu bola" },
    ],
  },
  {
    name: "Problemi sa Mokrenjem",
    description: "Učestalo mokrenje, inkontinencija ili zadržavanje urina",
    medications: [
      { name: "Oksibutinin", type: "lek", description: "Antiholinergik za hiperaktivnu bešiku" },
      { name: "Tolterodin", type: "lek", description: "Za učestalo mokrenje" },
      { name: "Mirabegron", type: "lek", description: "Beta-3 agonist za bešiku" },
      { name: "Desmopressin", type: "lek", description: "Za noćno mokrenje" },
    ],
    naturalRemedies: [
      { name: "Vežbe za karlično dno", type: "prirodni", description: "Kegelove vežbe" },
      { name: "Brusnica", type: "prirodni", description: "Prevencija infekcija" },
      { name: "Trening bešike", type: "prirodni", description: "Odloženo mokrenje" },
      { name: "Ograničenje kofeina", type: "prirodni", description: "Izbegavanje iritansa" },
    ],
  },
  {
    name: "Problemi sa Vidom",
    description: "Optički neuritis, dvoslike, zamagljen vid",
    medications: [
      { name: "Kortikosteroidi IV", type: "lek", description: "Metilprednizolon za akutni neuritis" },
      { name: "Fampridin", type: "lek", description: "Poboljšava provodljivost nerava" },
    ],
    naturalRemedies: [
      { name: "Lutein i zeaksantin", type: "prirodni", description: "Karotenoidi za zdravlje očiju" },
      { name: "Bilberry (borovnica)", type: "prirodni", description: "Antioksidant za vid" },
      { name: "Omega-3", type: "prirodni", description: "Za zdravlje mrežnjače" },
      { name: "Odmor očiju", type: "prirodni", description: "Pravilo 20-20-20" },
    ],
  },
  {
    name: "Kognitivni Problemi",
    description: "Problemi sa pamćenjem, koncentracijom i procesiranjem informacija",
    medications: [
      { name: "Donepezil", type: "lek", description: "Inhibitor holinesteraze" },
      { name: "Memantine", type: "lek", description: "NMDA antagonist" },
    ],
    naturalRemedies: [
      { name: "Ginkgo biloba", type: "prirodni", description: "Poboljšava cirkulaciju u mozgu" },
      { name: "Bacopa monnieri", type: "prirodni", description: "Ayurvedska biljka za memoriju" },
      { name: "Omega-3 DHA", type: "prirodni", description: "Za zdravlje mozga" },
      { name: "Kognitivna rehabilitacija", type: "prirodni", description: "Vežbe za mozak" },
      { name: "Mentalne igre", type: "prirodni", description: "Sudoku, ukrštenice, puzzle" },
    ],
  },
  {
    name: "Depresija i Anksioznost",
    description: "Promene raspoloženja česte kod pacijenata sa MS",
    medications: [
      { name: "Sertralin", type: "lek", description: "SSRI antidepresiv" },
      { name: "Escitalopram", type: "lek", description: "SSRI za anksioznost i depresiju" },
      { name: "Venlafaksin", type: "lek", description: "SNRI antidepresiv" },
      { name: "Bupropion", type: "lek", description: "Atipični antidepresiv" },
    ],
    naturalRemedies: [
      { name: "Kantarion", type: "prirodni", description: "Za blagu do umerenu depresiju" },
      { name: "SAMe", type: "prirodni", description: "S-adenozilmetionin" },
      { name: "Psihoterapija", type: "prirodni", description: "Kognitivno-bihejvioralna terapija" },
      { name: "Socijalna podrška", type: "prirodni", description: "Grupe za podršku" },
      { name: "Redovna fizička aktivnost", type: "prirodni", description: "Endorfini" },
    ],
  },
  {
    name: "Tremor i Problemi sa Koordinacijom",
    description: "Drhtanje, ataksija i problemi sa ravnotežom",
    medications: [
      { name: "Propranolol", type: "lek", description: "Beta blokator za tremor" },
      { name: "Klonazepam", type: "lek", description: "Za cerebelarni tremor" },
      { name: "Ondansetron", type: "lek", description: "Za tremor kod MS" },
      { name: "Izoniazid", type: "lek", description: "U malim dozama za tremor" },
    ],
    naturalRemedies: [
      { name: "Vežbe za ravnotežu", type: "prirodni", description: "Vestibularna rehabilitacija" },
      { name: "Tai Chi", type: "prirodni", description: "Poboljšava ravnotežu i koordinaciju" },
      { name: "Proprioceptivne vežbe", type: "prirodni", description: "Senzorna integracija" },
      { name: "Terapija okupacijom", type: "prirodni", description: "Adaptivne tehnike" },
    ],
  },
  {
    name: "Problemi sa Govorom i Gutanjem",
    description: "Dizartrija i disfagija",
    medications: [
      { name: "Baklofen", type: "lek", description: "Za spasticitet mišića grla" },
    ],
    naturalRemedies: [
      { name: "Logopedska terapija", type: "prirodni", description: "Vežbe za govor" },
      { name: "Vežbe za gutanje", type: "prirodni", description: "Jačanje mišića" },
      { name: "Modifikacija ishrane", type: "prirodni", description: "Promenjene teksture hrane" },
      { name: "Vežbe za lice", type: "prirodni", description: "Jačanje orofacijalnih mišića" },
    ],
  },
  {
    name: "Seksualna Disfunkcija",
    description: "Erektilna disfunkcija, smanjen libido, problemi sa orgazmom",
    medications: [
      { name: "Sildenafil (Viagra)", type: "lek", description: "Za erektilnu disfunkciju" },
      { name: "Tadalafil (Cialis)", type: "lek", description: "Za erektilnu disfunkciju" },
      { name: "Alprostadil", type: "lek", description: "Injekcije ili supozitorije" },
    ],
    naturalRemedies: [
      { name: "Maca koren", type: "prirodni", description: "Adaptogen za libido" },
      { name: "L-arginin", type: "prirodni", description: "Aminokiselina za cirkulaciju" },
      { name: "Savetovanje parova", type: "prirodni", description: "Psihoseksualna terapija" },
      { name: "Vežbe za karlično dno", type: "prirodni", description: "Kegelove vežbe" },
    ],
  },
];

const dmtMedications = [
  {
    category: "Visoka Efikasnost",
    drugs: [
      { name: "Alemtuzumab (Lemtrada)", available: true, description: "Monoklonsko antitelo, IV infuzija" },
      { name: "Natalizumab (Tysabri)", available: true, description: "Monoklonsko antitelo, IV infuzija mesečno" },
      { name: "Ocrelizumab (Ocrevus)", available: true, description: "Anti-CD20 antitelo, IV na 6 meseci" },
      { name: "Ofatumumab (Kesimpta)", available: false, description: "Supkutane injekcije mesečno" },
    ],
  },
  {
    category: "Dobra Efikasnost",
    drugs: [
      { name: "Kladribin (Mavenclad)", available: true, description: "Oralne tablete, 2 kursa godišnje" },
      { name: "Dimetilfumarat (Tecfidera)", available: true, description: "Oralne tablete dva puta dnevno" },
      { name: "Fingolimod (Gilenya)", available: true, description: "Oralna kapsula jednom dnevno" },
      { name: "Siponimod (Mayzent)", available: true, description: "Oralne tablete za SPMS" },
      { name: "Ozanimod (Zeposia)", available: false, description: "Oralna kapsula jednom dnevno" },
    ],
  },
  {
    category: "Umerena Efikasnost",
    drugs: [
      { name: "Glatiramer acetat (Copaxone)", available: true, description: "Supkutane injekcije" },
      { name: "Interferon-beta 1a (Avonex, Rebif)", available: true, description: "IM ili SC injekcije" },
      { name: "Interferon-beta 1b (Betaferon)", available: true, description: "SC injekcije svaki drugi dan" },
      { name: "Teriflunomid (Aubagio)", available: true, description: "Oralna tableta jednom dnevno" },
    ],
  },
];

const SymptomsSection = () => {
  const [selectedSymptom, setSelectedSymptom] = useState<Symptom>(symptomsData[0]);

  return (
    <section id="simptomi" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Simptomi i Terapija
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Kompletan vodič kroz simptome MS sa dostupnim lekovima i prirodnim lekovima
          </p>
        </div>

        <Tabs defaultValue="simptomi" className="w-full">
          <TabsList className="grid w-full max-w-md mx-auto grid-cols-2 mb-8">
            <TabsTrigger value="simptomi">Simptomi</TabsTrigger>
            <TabsTrigger value="dmt">DMT Lekovi</TabsTrigger>
          </TabsList>

          <TabsContent value="simptomi">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <Card className="lg:col-span-1">
                <CardHeader>
                  <CardTitle className="text-lg">Izaberite Simptom</CardTitle>
                </CardHeader>
                <CardContent className="p-0">
                  <div className="max-h-[500px] overflow-y-auto">
                    {symptomsData.map((symptom, index) => (
                      <button
                        key={index}
                        onClick={() => setSelectedSymptom(symptom)}
                        className={`w-full text-left px-4 py-3 border-b border-border hover:bg-accent transition-colors ${
                          selectedSymptom.name === symptom.name ? "bg-accent" : ""
                        }`}
                      >
                        <span className="font-medium text-foreground">{symptom.name}</span>
                      </button>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card className="lg:col-span-2">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    {selectedSymptom.name}
                  </CardTitle>
                  <p className="text-sm text-muted-foreground">{selectedSymptom.description}</p>
                </CardHeader>
                <CardContent>
                  <div className="space-y-6">
                    <div>
                      <h4 className="flex items-center gap-2 font-semibold text-foreground mb-3">
                        <Pill className="h-4 w-4 text-primary" />
                        Lekovi
                      </h4>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {selectedSymptom.medications.map((med, index) => (
                          <div key={index} className="bg-secondary/50 rounded-lg p-3">
                            <div className="font-medium text-foreground text-sm">{med.name}</div>
                            <div className="text-xs text-muted-foreground">{med.description}</div>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div>
                      <h4 className="flex items-center gap-2 font-semibold text-foreground mb-3">
                        <Leaf className="h-4 w-4 text-success" />
                        Prirodni Lekovi i Pristupi
                      </h4>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {selectedSymptom.naturalRemedies.map((remedy, index) => (
                          <div key={index} className="bg-accent/50 rounded-lg p-3">
                            <div className="font-medium text-foreground text-sm">{remedy.name}</div>
                            <div className="text-xs text-muted-foreground">{remedy.description}</div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="dmt">
            <div className="mb-6">
              <Card className="bg-warning/10 border-warning/30">
                <CardContent className="pt-4 flex gap-3">
                  <AlertCircle className="h-5 w-5 text-warning shrink-0 mt-0.5" />
                  <p className="text-sm text-foreground">
                    DMT (Disease-Modifying Therapies) lekovi menjaju tok bolesti i smanjuju broj relapsa. 
                    Ovi lekovi se prepisuju od strane neurologa i zahtevaju redovan monitoring.
                  </p>
                </CardContent>
              </Card>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {dmtMedications.map((category, index) => (
                <Card key={index}>
                  <CardHeader>
                    <CardTitle className="text-lg">{category.category}</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    {category.drugs.map((drug, drugIndex) => (
                      <div key={drugIndex} className="border-b border-border pb-3 last:border-0 last:pb-0">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="font-medium text-foreground text-sm">{drug.name}</span>
                          <Badge variant={drug.available ? "default" : "secondary"} className="text-xs">
                            {drug.available ? "Dostupno u Srbiji" : "Nije dostupno"}
                          </Badge>
                        </div>
                        <p className="text-xs text-muted-foreground">{drug.description}</p>
                      </div>
                    ))}
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </section>
  );
};

export default SymptomsSection;

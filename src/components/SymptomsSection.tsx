import { useState, useMemo } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Pill, Leaf, AlertCircle } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

interface Treatment {
  nameKey: string;
  type: "lek" | "prirodni";
  descKey: string;
}

interface Symptom {
  id: string;
  nameKey: string;
  descKey: string;
  medications: Treatment[];
  naturalRemedies: Treatment[];
}

const symptomsData: Symptom[] = [
  {
    id: "fatigue",
    nameKey: "symptom.fatigue.name",
    descKey: "symptom.fatigue.desc",
    medications: [
      { nameKey: "Amantadin", type: "lek", descKey: "symptom.fatigue.med.amantadine" },
      { nameKey: "Modafinil", type: "lek", descKey: "symptom.fatigue.med.modafinil" },
      { nameKey: "Metilfenidat", type: "lek", descKey: "symptom.fatigue.med.methylphenidate" },
    ],
    naturalRemedies: [
      { nameKey: "Ginseng", type: "prirodni", descKey: "symptom.fatigue.nat.ginseng" },
      { nameKey: "Koenzim Q10", type: "prirodni", descKey: "symptom.fatigue.nat.coq10" },
      { nameKey: "Vitamin D", type: "prirodni", descKey: "symptom.fatigue.nat.vitamind" },
      { nameKey: "Omega-3", type: "prirodni", descKey: "symptom.fatigue.nat.omega3" },
      { nameKey: "exercise.1.aerobic.name", type: "prirodni", descKey: "symptom.fatigue.nat.aerobic" },
    ],
  },
  {
    id: "spasticity",
    nameKey: "symptom.spasticity.name",
    descKey: "symptom.spasticity.desc",
    medications: [
      { nameKey: "Baklofen", type: "lek", descKey: "symptom.spasticity.med.baclofen" },
      { nameKey: "Tizanidin", type: "lek", descKey: "symptom.spasticity.med.tizanidine" },
      { nameKey: "Botulinum toksin", type: "lek", descKey: "symptom.spasticity.med.botox" },
      { nameKey: "Gabapentin", type: "lek", descKey: "symptom.spasticity.med.gabapentin" },
      { nameKey: "Diazepam", type: "lek", descKey: "symptom.spasticity.med.diazepam" },
    ],
    naturalRemedies: [
      { nameKey: "exercise.1.yoga.name", type: "prirodni", descKey: "symptom.spasticity.nat.stretching" },
      { nameKey: "Magnezijum", type: "prirodni", descKey: "symptom.spasticity.nat.magnesium" },
      { nameKey: "symptom.spasticity.nat.acupuncture", type: "prirodni", descKey: "symptom.spasticity.nat.acupuncture" },
      { nameKey: "exercise.3.aquatic.name", type: "prirodni", descKey: "symptom.spasticity.nat.hydrotherapy" },
      { nameKey: "symptom.spasticity.nat.massage", type: "prirodni", descKey: "symptom.spasticity.nat.massage" },
    ],
  },
  {
    id: "pain",
    nameKey: "symptom.pain.name",
    descKey: "symptom.pain.desc",
    medications: [
      { nameKey: "Gabapentin", type: "lek", descKey: "symptom.pain.med.gabapentin" },
      { nameKey: "Pregabalin", type: "lek", descKey: "symptom.pain.med.pregabalin" },
      { nameKey: "Duloksetin", type: "lek", descKey: "symptom.pain.med.duloxetine" },
      { nameKey: "Amitriptilin", type: "lek", descKey: "symptom.pain.med.amitriptyline" },
      { nameKey: "Karbamazepin", type: "lek", descKey: "symptom.pain.med.carbamazepine" },
    ],
    naturalRemedies: [
      { nameKey: "Alpha-lipoic acid", type: "prirodni", descKey: "symptom.pain.nat.ala" },
      { nameKey: "Curcumin", type: "prirodni", descKey: "symptom.pain.nat.curcumin" },
      { nameKey: "CBD", type: "prirodni", descKey: "symptom.pain.nat.cbd" },
      { nameKey: "TENS", type: "prirodni", descKey: "symptom.pain.nat.tens" },
      { nameKey: "symptom.pain.nat.meditation", type: "prirodni", descKey: "symptom.pain.nat.meditation" },
    ],
  },
  {
    id: "bladder",
    nameKey: "symptom.bladder.name",
    descKey: "symptom.bladder.desc",
    medications: [
      { nameKey: "Oksibutinin", type: "lek", descKey: "symptom.bladder.med.oxybutynin" },
      { nameKey: "Tolterodin", type: "lek", descKey: "symptom.bladder.med.tolterodine" },
      { nameKey: "Mirabegron", type: "lek", descKey: "symptom.bladder.med.mirabegron" },
      { nameKey: "Desmopressin", type: "lek", descKey: "symptom.bladder.med.desmopressin" },
    ],
    naturalRemedies: [
      { nameKey: "symptom.bladder.nat.pelvic", type: "prirodni", descKey: "symptom.bladder.nat.pelvic" },
      { nameKey: "Cranberry", type: "prirodni", descKey: "symptom.bladder.nat.cranberry" },
      { nameKey: "symptom.bladder.nat.training", type: "prirodni", descKey: "symptom.bladder.nat.training" },
      { nameKey: "symptom.bladder.nat.caffeine", type: "prirodni", descKey: "symptom.bladder.nat.caffeine" },
    ],
  },
  {
    id: "vision",
    nameKey: "symptom.vision.name",
    descKey: "symptom.vision.desc",
    medications: [
      { nameKey: "Kortikosteroidi IV", type: "lek", descKey: "symptom.vision.med.corticosteroids" },
      { nameKey: "Fampridin", type: "lek", descKey: "symptom.vision.med.fampridine" },
    ],
    naturalRemedies: [
      { nameKey: "Lutein & Zeaxanthin", type: "prirodni", descKey: "symptom.vision.nat.lutein" },
      { nameKey: "Bilberry", type: "prirodni", descKey: "symptom.vision.nat.bilberry" },
      { nameKey: "Omega-3", type: "prirodni", descKey: "symptom.vision.nat.omega3" },
      { nameKey: "symptom.vision.nat.eyerest", type: "prirodni", descKey: "symptom.vision.nat.eyerest" },
    ],
  },
  {
    id: "cognitive",
    nameKey: "symptom.cognitive.name",
    descKey: "symptom.cognitive.desc",
    medications: [
      { nameKey: "Donepezil", type: "lek", descKey: "symptom.cognitive.med.donepezil" },
      { nameKey: "Memantine", type: "lek", descKey: "symptom.cognitive.med.memantine" },
    ],
    naturalRemedies: [
      { nameKey: "Ginkgo biloba", type: "prirodni", descKey: "symptom.cognitive.nat.ginkgo" },
      { nameKey: "Bacopa monnieri", type: "prirodni", descKey: "symptom.cognitive.nat.bacopa" },
      { nameKey: "Omega-3 DHA", type: "prirodni", descKey: "symptom.cognitive.nat.omega3dha" },
      { nameKey: "symptom.cognitive.nat.rehab", type: "prirodni", descKey: "symptom.cognitive.nat.rehab" },
      { nameKey: "symptom.cognitive.nat.games", type: "prirodni", descKey: "symptom.cognitive.nat.games" },
    ],
  },
  {
    id: "depression",
    nameKey: "symptom.depression.name",
    descKey: "symptom.depression.desc",
    medications: [
      { nameKey: "Sertralin", type: "lek", descKey: "symptom.depression.med.sertraline" },
      { nameKey: "Escitalopram", type: "lek", descKey: "symptom.depression.med.escitalopram" },
      { nameKey: "Venlafaksin", type: "lek", descKey: "symptom.depression.med.venlafaxine" },
      { nameKey: "Bupropion", type: "lek", descKey: "symptom.depression.med.bupropion" },
    ],
    naturalRemedies: [
      { nameKey: "St. John's Wort", type: "prirodni", descKey: "symptom.depression.nat.stjohnswort" },
      { nameKey: "SAMe", type: "prirodni", descKey: "symptom.depression.nat.same" },
      { nameKey: "CBT", type: "prirodni", descKey: "symptom.depression.nat.therapy" },
      { nameKey: "symptom.depression.nat.support", type: "prirodni", descKey: "symptom.depression.nat.support" },
      { nameKey: "symptom.depression.nat.exercise", type: "prirodni", descKey: "symptom.depression.nat.exercise" },
    ],
  },
  {
    id: "tremor",
    nameKey: "symptom.tremor.name",
    descKey: "symptom.tremor.desc",
    medications: [
      { nameKey: "Propranolol", type: "lek", descKey: "symptom.tremor.med.propranolol" },
      { nameKey: "Klonazepam", type: "lek", descKey: "symptom.tremor.med.clonazepam" },
      { nameKey: "Ondansetron", type: "lek", descKey: "symptom.tremor.med.ondansetron" },
      { nameKey: "Izoniazid", type: "lek", descKey: "symptom.tremor.med.isoniazid" },
    ],
    naturalRemedies: [
      { nameKey: "symptom.tremor.nat.balance", type: "prirodni", descKey: "symptom.tremor.nat.balance" },
      { nameKey: "Tai Chi", type: "prirodni", descKey: "symptom.tremor.nat.taichi" },
      { nameKey: "symptom.tremor.nat.proprioceptive", type: "prirodni", descKey: "symptom.tremor.nat.proprioceptive" },
      { nameKey: "symptom.tremor.nat.occupational", type: "prirodni", descKey: "symptom.tremor.nat.occupational" },
    ],
  },
  {
    id: "speech",
    nameKey: "symptom.speech.name",
    descKey: "symptom.speech.desc",
    medications: [
      { nameKey: "Baklofen", type: "lek", descKey: "symptom.speech.med.baclofen" },
    ],
    naturalRemedies: [
      { nameKey: "symptom.speech.nat.speechtherapy", type: "prirodni", descKey: "symptom.speech.nat.speechtherapy" },
      { nameKey: "symptom.speech.nat.swallowing", type: "prirodni", descKey: "symptom.speech.nat.swallowing" },
      { nameKey: "symptom.speech.nat.diet", type: "prirodni", descKey: "symptom.speech.nat.diet" },
      { nameKey: "symptom.speech.nat.facial", type: "prirodni", descKey: "symptom.speech.nat.facial" },
    ],
  },
  {
    id: "sexual",
    nameKey: "symptom.sexual.name",
    descKey: "symptom.sexual.desc",
    medications: [
      { nameKey: "Sildenafil (Viagra)", type: "lek", descKey: "symptom.sexual.med.sildenafil" },
      { nameKey: "Tadalafil (Cialis)", type: "lek", descKey: "symptom.sexual.med.tadalafil" },
      { nameKey: "Alprostadil", type: "lek", descKey: "symptom.sexual.med.alprostadil" },
    ],
    naturalRemedies: [
      { nameKey: "Maca", type: "prirodni", descKey: "symptom.sexual.nat.maca" },
      { nameKey: "L-arginin", type: "prirodni", descKey: "symptom.sexual.nat.larginine" },
      { nameKey: "symptom.sexual.nat.counseling", type: "prirodni", descKey: "symptom.sexual.nat.counseling" },
      { nameKey: "symptom.sexual.nat.pelvic", type: "prirodni", descKey: "symptom.sexual.nat.pelvic" },
    ],
  },
];

interface DmtDrug {
  name: string;
  available: boolean;
  descKey: string;
}

interface DmtCategory {
  categoryKey: string;
  drugs: DmtDrug[];
}

const dmtMedications: DmtCategory[] = [
  {
    categoryKey: "symptoms.highEfficacy",
    drugs: [
      { name: "Alemtuzumab (Lemtrada)", available: true, descKey: "dmt.alemtuzumab" },
      { name: "Natalizumab (Tysabri)", available: true, descKey: "dmt.natalizumab" },
      { name: "Ocrelizumab (Ocrevus)", available: true, descKey: "dmt.ocrelizumab" },
      { name: "Ofatumumab (Kesimpta)", available: false, descKey: "dmt.ofatumumab" },
    ],
  },
  {
    categoryKey: "symptoms.goodEfficacy",
    drugs: [
      { name: "Kladribin (Mavenclad)", available: true, descKey: "dmt.cladribine" },
      { name: "Dimetilfumarat (Tecfidera)", available: true, descKey: "dmt.dimethylfumarate" },
      { name: "Fingolimod (Gilenya)", available: true, descKey: "dmt.fingolimod" },
      { name: "Siponimod (Mayzent)", available: true, descKey: "dmt.siponimod" },
      { name: "Ozanimod (Zeposia)", available: false, descKey: "dmt.ozanimod" },
    ],
  },
  {
    categoryKey: "symptoms.moderateEfficacy",
    drugs: [
      { name: "Glatiramer acetat (Copaxone)", available: true, descKey: "dmt.glatiramer" },
      { name: "Interferon-beta 1a (Avonex, Rebif)", available: true, descKey: "dmt.interferon1a" },
      { name: "Interferon-beta 1b (Betaferon)", available: true, descKey: "dmt.interferon1b" },
      { name: "Teriflunomid (Aubagio)", available: true, descKey: "dmt.teriflunomide" },
    ],
  },
];

const SymptomsSection = () => {
  const { t } = useLanguage();
  const [selectedSymptomId, setSelectedSymptomId] = useState<string>(symptomsData[0].id);
  
  const selectedSymptom = useMemo(() => 
    symptomsData.find(s => s.id === selectedSymptomId) || symptomsData[0],
    [selectedSymptomId]
  );

  return (
    <section id="simptomi" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            {t("symptoms.title")}
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            {t("symptoms.description")}
          </p>
        </div>

        <Tabs defaultValue="simptomi" className="w-full">
          <TabsList className="grid w-full max-w-md mx-auto grid-cols-2 mb-8">
            <TabsTrigger value="simptomi">{t("symptoms.tab.symptoms")}</TabsTrigger>
            <TabsTrigger value="dmt">{t("symptoms.tab.dmt")}</TabsTrigger>
          </TabsList>

          <TabsContent value="simptomi">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <Card className="lg:col-span-1">
                <CardHeader>
                  <CardTitle className="text-lg">{t("symptoms.selectSymptom")}</CardTitle>
                </CardHeader>
                <CardContent className="p-0">
                  <div className="max-h-[500px] overflow-y-auto">
                    {symptomsData.map((symptom) => (
                      <button
                        key={symptom.id}
                        onClick={() => setSelectedSymptomId(symptom.id)}
                        className={`w-full text-left px-4 py-3 border-b border-border hover:bg-accent transition-colors ${
                          selectedSymptomId === symptom.id ? "bg-accent" : ""
                        }`}
                      >
                        <span className="font-medium text-foreground">{t(symptom.nameKey)}</span>
                      </button>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card className="lg:col-span-2">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    {t(selectedSymptom.nameKey)}
                  </CardTitle>
                  <p className="text-sm text-muted-foreground">{t(selectedSymptom.descKey)}</p>
                </CardHeader>
                <CardContent>
                  <div className="space-y-6">
                    <div>
                      <h4 className="flex items-center gap-2 font-semibold text-foreground mb-3">
                        <Pill className="h-4 w-4 text-primary" />
                        {t("symptoms.medications")}
                      </h4>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {selectedSymptom.medications.map((med, index) => (
                          <div key={index} className="bg-secondary/50 rounded-lg p-3">
                            <div className="font-medium text-foreground text-sm">{med.nameKey}</div>
                            <div className="text-xs text-muted-foreground">{t(med.descKey)}</div>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div>
                      <h4 className="flex items-center gap-2 font-semibold text-foreground mb-3">
                        <Leaf className="h-4 w-4 text-success" />
                        {t("symptoms.naturalRemedies")}
                      </h4>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {selectedSymptom.naturalRemedies.map((remedy, index) => (
                          <div key={index} className="bg-accent/50 rounded-lg p-3">
                            <div className="font-medium text-foreground text-sm">
                              {remedy.nameKey.startsWith("symptom.") || remedy.nameKey.startsWith("exercise.") 
                                ? t(remedy.nameKey) 
                                : remedy.nameKey}
                            </div>
                            <div className="text-xs text-muted-foreground">{t(remedy.descKey)}</div>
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
                    {t("symptoms.dmtWarning")}
                  </p>
                </CardContent>
              </Card>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {dmtMedications.map((category, index) => (
                <Card key={index}>
                  <CardHeader>
                    <CardTitle className="text-lg">{t(category.categoryKey)}</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    {category.drugs.map((drug, drugIndex) => (
                      <div key={drugIndex} className="border-b border-border pb-3 last:border-0 last:pb-0">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="font-medium text-foreground text-sm">{drug.name}</span>
                          <Badge variant={drug.available ? "default" : "secondary"} className="text-xs">
                            {drug.available ? t("symptoms.available") : t("symptoms.notAvailable")}
                          </Badge>
                        </div>
                        <p className="text-xs text-muted-foreground">{t(drug.descKey)}</p>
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

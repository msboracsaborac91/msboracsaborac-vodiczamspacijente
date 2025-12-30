import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { ExternalLink, Activity, Heart, Brain, Move } from "lucide-react";

interface Exercise {
  name: string;
  description: string;
  duration: string;
  frequency: string;
  benefits: string[];
  videoLinks?: { title: string; url: string }[];
}

interface EdssLevel {
  score: string;
  description: string;
  mobility: string;
  exercises: Exercise[];
}

const edssLevels: EdssLevel[] = [
  {
    score: "1.0-1.5",
    description: "Minimalni neurološki znaci",
    mobility: "Puna pokretljivost, bez ograničenja",
    exercises: [
      {
        name: "Aerobne vežbe visokog intenziteta",
        description: "Trčanje, brzo hodanje, plivanje, vožnja bicikla",
        duration: "30-45 minuta",
        frequency: "4-5 puta nedeljno",
        benefits: ["Kardiovaskularna kondicija", "Povećanje energije", "Smanjenje umora"],
        videoLinks: [
          { title: "MS Aerobne Vežbe", url: "https://www.youtube.com/results?search_query=multiple+sclerosis+aerobic+exercise" },
        ],
      },
      {
        name: "Trening snage",
        description: "Vežbe sa tegovima, elastične trake, vežbe sa sopstvenom težinom",
        duration: "30-40 minuta",
        frequency: "3 puta nedeljno",
        benefits: ["Jačanje mišića", "Povećanje koštane gustine", "Poboljšanje metabolizma"],
        videoLinks: [
          { title: "MS Trening Snage", url: "https://www.youtube.com/results?search_query=multiple+sclerosis+strength+training" },
        ],
      },
      {
        name: "HIIT trening",
        description: "Intervalni trening visokog intenziteta",
        duration: "20-30 minuta",
        frequency: "2-3 puta nedeljno",
        benefits: ["Poboljšanje kondicije", "Sagorevanje kalorija", "Povećanje izdržljivosti"],
      },
      {
        name: "Joga i Pilates",
        description: "Vežbe za fleksibilnost, snagu jezgra i ravnotežu",
        duration: "45-60 minuta",
        frequency: "2-3 puta nedeljno",
        benefits: ["Fleksibilnost", "Mentalni mir", "Jačanje mišića jezgra"],
        videoLinks: [
          { title: "MS Joga", url: "https://www.youtube.com/results?search_query=yoga+for+multiple+sclerosis" },
        ],
      },
    ],
  },
  {
    score: "2.0-2.5",
    description: "Blagi invaliditet u jednom funkcionalnom sistemu",
    mobility: "Puna pokretljivost, blage poteškoće",
    exercises: [
      {
        name: "Umereno aerobno vežbanje",
        description: "Brzo hodanje, plivanje, vožnja stacionarnog bicikla",
        duration: "30-40 minuta",
        frequency: "4-5 puta nedeljno",
        benefits: ["Očuvanje kondicije", "Smanjenje umora", "Kontrola težine"],
        videoLinks: [
          { title: "MS Hodanje Vežbe", url: "https://www.youtube.com/results?search_query=MS+walking+exercises" },
        ],
      },
      {
        name: "Trening ravnoteže",
        description: "Stajanje na jednoj nozi, hodanje po liniji, balans daska",
        duration: "15-20 minuta",
        frequency: "Svakodnevno",
        benefits: ["Prevencija padova", "Propriocepcija", "Koordinacija"],
        videoLinks: [
          { title: "MS Ravnoteža", url: "https://www.youtube.com/results?search_query=multiple+sclerosis+balance+exercises" },
        ],
      },
      {
        name: "Funkcionalni trening snage",
        description: "Čučnjevi, iskoraci, sklekovi uz zid, vežbe sa elastičnim trakama",
        duration: "25-30 minuta",
        frequency: "3 puta nedeljno",
        benefits: ["Funkcionalna snaga", "Lakše svakodnevne aktivnosti"],
      },
      {
        name: "Tai Chi",
        description: "Spora, kontrolisana kineska veština",
        duration: "30-45 minuta",
        frequency: "2-3 puta nedeljno",
        benefits: ["Ravnoteža", "Smanjenje stresa", "Fleksibilnost"],
        videoLinks: [
          { title: "Tai Chi za MS", url: "https://www.youtube.com/results?search_query=tai+chi+multiple+sclerosis" },
        ],
      },
    ],
  },
  {
    score: "3.0-3.5",
    description: "Umereni invaliditet, puna pokretljivost",
    mobility: "Može hodati bez pomoći, ali se primećuju problemi",
    exercises: [
      {
        name: "Hodanje sa pauzama",
        description: "Intervalno hodanje sa periodima odmora",
        duration: "20-30 minuta",
        frequency: "Svakodnevno",
        benefits: ["Održavanje mobilnosti", "Kondicija", "Mentalno zdravlje"],
      },
      {
        name: "Akvatične vežbe",
        description: "Vežbe u bazenu, akvaerobik",
        duration: "30-45 minuta",
        frequency: "3-4 puta nedeljno",
        benefits: ["Smanjeno opterećenje zglobova", "Hlađenje tela", "Pun opseg pokreta"],
        videoLinks: [
          { title: "MS Vežbe u Vodi", url: "https://www.youtube.com/results?search_query=aquatic+exercises+multiple+sclerosis" },
        ],
      },
      {
        name: "Vežbe za jačanje nogu",
        description: "Podizanje nogu, stezanje mišića, vežbe sa stolice",
        duration: "15-20 minuta",
        frequency: "Svakodnevno",
        benefits: ["Jačanje nogu", "Prevencija slabosti"],
      },
      {
        name: "Vežbe disanja",
        description: "Dijafragmalno disanje, kontrolisano disanje",
        duration: "10-15 minuta",
        frequency: "Svakodnevno",
        benefits: ["Smanjenje stresa", "Poboljšanje kapaciteta pluća"],
      },
    ],
  },
  {
    score: "4.0-4.5",
    description: "Značajan invaliditet, može hodati bez odmora 500m",
    mobility: "Ograničena, ali još uvek može hodati samostalno",
    exercises: [
      {
        name: "Kratke šetnje",
        description: "Hodanje na kratke distance sa čestim odmorima",
        duration: "10-20 minuta",
        frequency: "2-3 puta dnevno",
        benefits: ["Održavanje mobilnosti", "Cirkulacija"],
      },
      {
        name: "Vežbe sa stolice",
        description: "Podizanje ruku, rotacije trupa, podizanje kolena",
        duration: "20-30 minuta",
        frequency: "Svakodnevno",
        benefits: ["Očuvanje snage", "Fleksibilnost"],
        videoLinks: [
          { title: "MS Vežbe sa Stolice", url: "https://www.youtube.com/results?search_query=chair+exercises+multiple+sclerosis" },
        ],
      },
      {
        name: "Stacionarni bicikl (recumbent)",
        description: "Vožnja ležećeg bicikla sa naslonom",
        duration: "15-25 minuta",
        frequency: "3-4 puta nedeljno",
        benefits: ["Kardio bez opterećenja nogu", "Jačanje nogu"],
      },
      {
        name: "Istezanje",
        description: "Blago istezanje svih glavnih mišićnih grupa",
        duration: "15-20 minuta",
        frequency: "Svakodnevno",
        benefits: ["Prevencija kontraktura", "Fleksibilnost"],
        videoLinks: [
          { title: "MS Istezanje", url: "https://www.youtube.com/results?search_query=stretching+for+MS+patients" },
        ],
      },
    ],
  },
  {
    score: "5.0-5.5",
    description: "Može hodati 100-200m bez pomoći",
    mobility: "Potrebna pomoć za duže distance",
    exercises: [
      {
        name: "Hodanje uz podršku",
        description: "Hodanje sa štapom ili hodalicom na kratke distance",
        duration: "10-15 minuta",
        frequency: "Više puta dnevno",
        benefits: ["Održavanje funkcije hoda"],
      },
      {
        name: "Transfer vežbe",
        description: "Vežbe ustajanja i sedanja, transfer sa stolice",
        duration: "10-15 minuta",
        frequency: "Svakodnevno",
        benefits: ["Funkcionalna nezavisnost", "Snaga nogu"],
        videoLinks: [
          { title: "MS Transfer Vežbe", url: "https://www.youtube.com/results?search_query=MS+transfer+exercises" },
        ],
      },
      {
        name: "Vežbe u ležećem položaju",
        description: "Podizanje nogu, mostovi, rotacije kukova",
        duration: "20 minuta",
        frequency: "Svakodnevno",
        benefits: ["Jačanje bez rizika od pada"],
      },
      {
        name: "Vežbe za ruke",
        description: "Podizanje tegova iz sedećeg položaja, elastične trake",
        duration: "15-20 minuta",
        frequency: "3-4 puta nedeljno",
        benefits: ["Očuvanje snage ruku", "Funkcionalna nezavisnost"],
      },
    ],
  },
  {
    score: "6.0-6.5",
    description: "Potrebna jednostrana ili obostrana pomoć za hodanje",
    mobility: "Korišćenje štapa, štaka ili hodalice",
    exercises: [
      {
        name: "Vežbe u sedećem položaju",
        description: "Kompletan program vežbi iz stolice ili invalidskih kolica",
        duration: "20-30 minuta",
        frequency: "Svakodnevno",
        benefits: ["Održavanje funkcije gornjih ekstremiteta", "Cirkulacija"],
        videoLinks: [
          { title: "MS Vežbe u Kolicima", url: "https://www.youtube.com/results?search_query=wheelchair+exercises+multiple+sclerosis" },
        ],
      },
      {
        name: "Pasivno istezanje",
        description: "Uz pomoć terapeuta ili člana porodice",
        duration: "20-30 minuta",
        frequency: "Svakodnevno",
        benefits: ["Prevencija kontraktura", "Održavanje opsega pokreta"],
      },
      {
        name: "Funkcionalno stajanje",
        description: "Stajanje uz podršku paralela ili štaka",
        duration: "5-15 minuta",
        frequency: "2-3 puta dnevno",
        benefits: ["Održavanje koštane gustine", "Cirkulacija"],
      },
      {
        name: "Ergometar za ruke",
        description: "Ručni bicikl za vežbanje gornjih ekstremiteta",
        duration: "15-20 minuta",
        frequency: "3-4 puta nedeljno",
        benefits: ["Kardio vežbanje", "Snaga ruku"],
      },
    ],
  },
  {
    score: "7.0-7.5",
    description: "Korišćenje invalidskih kolica većinu dana",
    mobility: "Može da prelazi samostalno kratke distance u kolicima",
    exercises: [
      {
        name: "Vežbe u invalidskim kolicima",
        description: "Pokreti rukama, rotacije trupa, vežbe za ramena",
        duration: "20-30 minuta",
        frequency: "Svakodnevno",
        benefits: ["Snaga za guranje kolica", "Prevencija bolova u ramenima"],
        videoLinks: [
          { title: "Vežbe za Korisnike Kolica", url: "https://www.youtube.com/results?search_query=exercises+for+wheelchair+users+MS" },
        ],
      },
      {
        name: "Aktivno-asistirane vežbe",
        description: "Pokreti nogu uz asistenciju",
        duration: "15-20 minuta",
        frequency: "Svakodnevno",
        benefits: ["Održavanje opsega pokreta", "Cirkulacija"],
      },
      {
        name: "Respiratorne vežbe",
        description: "Duboko disanje, vežbe sa insentivnim spirometrom",
        duration: "10-15 minuta",
        frequency: "2-3 puta dnevno",
        benefits: ["Prevencija plućnih komplikacija", "Kapacitet pluća"],
      },
      {
        name: "Pozicioniranje i pritisak",
        description: "Promene položaja za prevenciju dekubitusa",
        duration: "Na svakih 2 sata",
        frequency: "Tokom celog dana",
        benefits: ["Prevencija dekubitusa", "Udobnost"],
      },
    ],
  },
  {
    score: "8.0",
    description: "Vezan za krevet ili invalidska kolica većinu dana",
    mobility: "Potrebna asistencija za većinu aktivnosti",
    exercises: [
      {
        name: "Pasivne vežbe opsega pokreta",
        description: "Terapeut ili negovatelj pokreće zglobove",
        duration: "30-45 minuta",
        frequency: "2 puta dnevno",
        benefits: ["Prevencija kontraktura", "Cirkulacija", "Udobnost"],
        videoLinks: [
          { title: "Pasivne Vežbe za MS", url: "https://www.youtube.com/results?search_query=passive+range+of+motion+exercises+MS" },
        ],
      },
      {
        name: "Pozicioniranje u krevetu",
        description: "Redovne promene položaja",
        duration: "Na svakih 2 sata",
        frequency: "24/7",
        benefits: ["Prevencija dekubitusa", "Respiratorna funkcija"],
      },
      {
        name: "Vežbe disanja",
        description: "Asistirana ekspanzija grudnog koša, kašalj",
        duration: "10-15 minuta",
        frequency: "3-4 puta dnevno",
        benefits: ["Prevencija pneumonije", "Oksigenacija"],
      },
      {
        name: "Stimulacija i senzorna aktivnost",
        description: "Dodir, masaža, taktilna stimulacija",
        duration: "15-20 minuta",
        frequency: "Svakodnevno",
        benefits: ["Neurološka stimulacija", "Kvalitet života"],
      },
    ],
  },
];

const ExercisesSection = () => {
  return (
    <section id="vezbe" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Vežbe po EDSS Skali
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            EDSS (Expanded Disability Status Scale) je skala od 0 do 10 koja meri stepen invaliditeta.
            Izaberite vaš EDSS skor da biste videli preporučene vežbe.
          </p>
        </div>

        <Tabs defaultValue="1.0-1.5" className="w-full">
          <TabsList className="flex flex-wrap justify-center gap-2 h-auto bg-transparent mb-8">
            {edssLevels.map((level) => (
              <TabsTrigger
                key={level.score}
                value={level.score}
                className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
              >
                EDSS {level.score}
              </TabsTrigger>
            ))}
          </TabsList>

          {edssLevels.map((level) => (
            <TabsContent key={level.score} value={level.score}>
              <Card className="mb-6">
                <CardHeader>
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                    <CardTitle className="flex items-center gap-2">
                      <Activity className="h-5 w-5 text-primary" />
                      EDSS {level.score}
                    </CardTitle>
                    <Badge variant="secondary">{level.mobility}</Badge>
                  </div>
                  <p className="text-muted-foreground">{level.description}</p>
                </CardHeader>
              </Card>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {level.exercises.map((exercise, index) => (
                  <Card key={index} className="hover:shadow-lg transition-shadow">
                    <CardHeader>
                      <CardTitle className="text-lg flex items-center gap-2">
                        <Move className="h-4 w-4 text-primary" />
                        {exercise.name}
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <p className="text-sm text-muted-foreground">{exercise.description}</p>
                      
                      <div className="flex flex-wrap gap-4 text-sm">
                        <div>
                          <span className="text-muted-foreground">Trajanje: </span>
                          <span className="font-medium text-foreground">{exercise.duration}</span>
                        </div>
                        <div>
                          <span className="text-muted-foreground">Učestalost: </span>
                          <span className="font-medium text-foreground">{exercise.frequency}</span>
                        </div>
                      </div>

                      <div className="flex flex-wrap gap-2">
                        {exercise.benefits.map((benefit, i) => (
                          <Badge key={i} variant="outline" className="text-xs">
                            <Heart className="h-3 w-3 mr-1" />
                            {benefit}
                          </Badge>
                        ))}
                      </div>

                      {exercise.videoLinks && exercise.videoLinks.length > 0 && (
                        <div className="pt-2 border-t border-border">
                          <p className="text-xs text-muted-foreground mb-2">Video resursi:</p>
                          <div className="flex flex-wrap gap-2">
                            {exercise.videoLinks.map((link, i) => (
                              <a
                                key={i}
                                href={link.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1 text-xs text-primary hover:underline"
                              >
                                <ExternalLink className="h-3 w-3" />
                                {link.title}
                              </a>
                            ))}
                          </div>
                        </div>
                      )}
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>
          ))}
        </Tabs>
      </div>
    </section>
  );
};

export default ExercisesSection;

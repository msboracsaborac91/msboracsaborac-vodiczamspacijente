import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Users, TrendingUp, Baby, UserCheck } from "lucide-react";

const StatisticsSection = () => {
  const msTypes = [
    {
      type: "Relapsno-Remitentna MS (RRMS)",
      percentage: "87%",
      patients: "~10.416",
      description: "Najčešći oblik MS sa jasno definisanim atacima praćenim periodima oporavka",
      color: "bg-primary",
    },
    {
      type: "Primarno Progresivna MS (PPMS)",
      percentage: "~10%",
      patients: "~1.197",
      description: "Postepeno pogoršanje neuroloških funkcija od početka bolesti",
      color: "bg-info",
    },
    {
      type: "Sekundarno Progresivna MS (SPMS)",
      percentage: "~3%",
      patients: "~359",
      description: "Razvija se kod pacijenata koji su prethodno imali RRMS",
      color: "bg-warning",
    },
  ];

  const stats = [
    {
      icon: Users,
      value: "11.972",
      label: "Ukupno pacijenata",
      subtext: "1 od 600 osoba u Srbiji",
    },
    {
      icon: UserCheck,
      value: "67%",
      label: "Žena",
      subtext: "MS češće pogađa žene",
    },
    {
      icon: TrendingUp,
      value: "30",
      label: "Prosečna starost dijagnoze",
      subtext: "godina",
    },
    {
      icon: Baby,
      value: "143",
      label: "Dece sa MS",
      subtext: "Mlađih od 18 godina",
    },
  ];

  return (
    <section id="statistika" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Statistika MS u Srbiji
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Podaci preuzeti iz Atlas of MS - najsveobuhvatnije svetske studije epidemiologije multiple skleroze
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {stats.map((stat, index) => (
            <Card key={index} className="text-center hover:shadow-lg transition-shadow">
              <CardContent className="pt-6">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <stat.icon className="h-6 w-6 text-primary" />
                </div>
                <div className="text-3xl font-bold text-foreground mb-1">{stat.value}</div>
                <div className="text-sm font-medium text-foreground/80">{stat.label}</div>
                <div className="text-xs text-muted-foreground mt-1">{stat.subtext}</div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mb-8">
          <h3 className="text-2xl font-bold text-foreground mb-6 text-center">
            Tipovi Multiple Skleroze u Srbiji
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {msTypes.map((type, index) => (
              <Card key={index} className="overflow-hidden hover:shadow-lg transition-shadow">
                <div className={`h-2 ${type.color}`} />
                <CardHeader>
                  <CardTitle className="text-lg">{type.type}</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex items-baseline gap-2 mb-3">
                    <span className="text-3xl font-bold text-primary">{type.percentage}</span>
                    <span className="text-muted-foreground">({type.patients} pacijenata)</span>
                  </div>
                  <p className="text-sm text-muted-foreground">{type.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        <Card className="bg-secondary/50 border-primary/20">
          <CardContent className="pt-6">
            <p className="text-sm text-muted-foreground text-center">
              <strong>Izvor:</strong> Atlas of MS, Multiple Sclerosis International Federation (MSIF), 2020-2023. 
              U Srbiji postoji 20 neurologa specijalizovanih za MS i 20 medicinskih sestara specijalizovanih za MS, 
              što znači da 1 specijalista pokriva oko 599 pacijenata.
            </p>
          </CardContent>
        </Card>
      </div>
    </section>
  );
};

export default StatisticsSection;

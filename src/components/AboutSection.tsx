import { Card, CardContent } from "@/components/ui/card";
import { Brain, Zap, Shield, HelpCircle } from "lucide-react";

const AboutSection = () => {
  const facts = [
    {
      icon: Brain,
      title: "Šta je Multipla Skleroza?",
      description: "MS je hronična autoimuna bolest centralnog nervnog sistema. Imuni sistem napada mijelinski omotač koji štiti nervna vlakna, što dovodi do problema u komunikaciji između mozga i ostatka tela.",
    },
    {
      icon: Zap,
      title: "Kako Utiče na Telo?",
      description: "Oštećenje mijelina uzrokuje različite simptome: probleme sa vidom, slabost mišića, poteškoće sa ravnotežom, umor, utrnulost i kognitivne probleme. Simptomi variraju od osobe do osobe.",
    },
    {
      icon: Shield,
      title: "Može li se Lečiti?",
      description: "Iako trenutno ne postoji lek za MS, dostupni su lekovi koji modifikuju tok bolesti (DMT) i mogu značajno usporiti progresiju. Rana dijagnoza i lečenje su ključni za najbolje ishode.",
    },
    {
      icon: HelpCircle,
      title: "Ko Oboleva od MS?",
      description: "MS najčešće pogađa mlade odrasle osobe između 20 i 40 godina, a žene obolevaju 2-3 puta češće od muškaraca. Genetika i faktori okoline igraju ulogu u razvoju bolesti.",
    },
  ];

  return (
    <section id="o-bolesti" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Razumevanje Multiple Skleroze
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Osnovno znanje o bolesti pomaže pacijentima i njihovim porodicama da bolje 
            razumeju stanje i aktivno učestvuju u lečenju.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {facts.map((fact, index) => (
            <Card key={index} className="hover:shadow-lg transition-shadow">
              <CardContent className="pt-6">
                <div className="flex gap-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center shrink-0">
                    <fact.icon className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground mb-2">{fact.title}</h3>
                    <p className="text-sm text-muted-foreground">{fact.description}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AboutSection;

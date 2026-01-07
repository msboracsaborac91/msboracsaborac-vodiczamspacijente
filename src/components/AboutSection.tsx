import { Card, CardContent } from "@/components/ui/card";
import { Brain, Zap, Shield, HelpCircle } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

const AboutSection = () => {
  const { t } = useLanguage();

  const facts = [
    {
      icon: Brain,
      title: t("about.what.title"),
      description: t("about.what.description"),
    },
    {
      icon: Zap,
      title: t("about.how.title"),
      description: t("about.how.description"),
    },
    {
      icon: Shield,
      title: t("about.treatment.title"),
      description: t("about.treatment.description"),
    },
    {
      icon: HelpCircle,
      title: t("about.who.title"),
      description: t("about.who.description"),
    },
  ];

  return (
    <section id="o-bolesti" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            {t("about.title")}
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            {t("about.description")}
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

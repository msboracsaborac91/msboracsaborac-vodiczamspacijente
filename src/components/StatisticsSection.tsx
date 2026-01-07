import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Users, TrendingUp, Baby, UserCheck } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

const StatisticsSection = () => {
  const { t } = useLanguage();

  const msTypes = [
    {
      type: t("stats.rrms"),
      percentage: "87%",
      patients: "~10.416",
      description: t("stats.rrmsDesc"),
      color: "bg-primary",
    },
    {
      type: t("stats.ppms"),
      percentage: "~10%",
      patients: "~1.197",
      description: t("stats.ppmsDesc"),
      color: "bg-info",
    },
    {
      type: t("stats.spms"),
      percentage: "~3%",
      patients: "~359",
      description: t("stats.spmsDesc"),
      color: "bg-warning",
    },
  ];

  const stats = [
    {
      icon: Users,
      value: "11.972",
      label: t("stats.total"),
      subtext: t("stats.totalSubtext"),
    },
    {
      icon: UserCheck,
      value: "67%",
      label: t("stats.women"),
      subtext: t("stats.womenSubtext"),
    },
    {
      icon: TrendingUp,
      value: "30",
      label: t("stats.avgAge"),
      subtext: t("stats.avgAgeSubtext"),
    },
    {
      icon: Baby,
      value: "143",
      label: t("stats.children"),
      subtext: t("stats.childrenSubtext"),
    },
  ];

  return (
    <section id="statistika" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            {t("stats.title")}
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            {t("stats.description")}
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
            {t("stats.typesTitle")}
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
                    <span className="text-muted-foreground">({type.patients} {t("stats.patients")})</span>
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
              <strong>{t("stats.source")}</strong> {t("stats.sourceText")}
            </p>
          </CardContent>
        </Card>
      </div>
    </section>
  );
};

export default StatisticsSection;

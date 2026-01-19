import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ExternalLink, MapPin, Users, FlaskConical } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

interface ClinicalStudy {
  id: string;
  titleKey: string;
  sponsorKey: string;
  phaseKey: string;
  statusKey: string;
  countryKeys: string[];
  targetKey: string;
  interventionKey: string;
  enrollmentKey: string;
  startDate: string;
  descKey: string;
  link: string;
}

const clinicalStudies: ClinicalStudy[] = [
  {
    id: "octopus",
    titleKey: "study.octopus.title",
    sponsorKey: "study.octopus.sponsor",
    phaseKey: "study.octopus.phase",
    statusKey: "study.octopus.status",
    countryKeys: ["country.uk", "country.germany", "country.italy", "country.spain", "country.france"],
    targetKey: "study.octopus.target",
    interventionKey: "study.octopus.intervention",
    enrollmentKey: "study.octopus.enrollment",
    startDate: "2023",
    descKey: "study.octopus.desc",
    link: "https://ms-octopus.mrcctu.ucl.ac.uk/",
  },
  {
    id: "sizomus",
    titleKey: "study.sizomus.title",
    sponsorKey: "study.sizomus.sponsor",
    phaseKey: "study.sizomus.phase",
    statusKey: "study.sizomus.status",
    countryKeys: ["country.germany", "country.france", "country.italy", "country.belgium", "country.poland"],
    targetKey: "study.sizomus.target",
    interventionKey: "study.sizomus.intervention",
    enrollmentKey: "study.sizomus.enrollment",
    startDate: "2023",
    descKey: "study.sizomus.desc",
    link: "https://clinicaltrials.gov/search?cond=Multiple%20Sclerosis&intr=Siponimod&age=child",
  },
  {
    id: "evolution",
    titleKey: "study.evolution.title",
    sponsorKey: "study.evolution.sponsor",
    phaseKey: "study.evolution.phase",
    statusKey: "study.evolution.status",
    countryKeys: ["country.germany", "country.france", "country.spain", "country.italy", "country.czech", "country.poland", "country.austria"],
    targetKey: "study.evolution.target",
    interventionKey: "study.evolution.intervention",
    enrollmentKey: "study.evolution.enrollment",
    startDate: "2021",
    descKey: "study.evolution.desc",
    link: "https://clinicaltrials.gov/search?cond=Multiple%20Sclerosis&intr=Evobrutinib",
  },
  {
    id: "gemini",
    titleKey: "study.gemini.title",
    sponsorKey: "study.gemini.sponsor",
    phaseKey: "study.gemini.phase",
    statusKey: "study.gemini.status",
    countryKeys: ["country.germany", "country.switzerland", "country.italy", "country.spain", "country.netherlands", "country.belgium"],
    targetKey: "study.gemini.target",
    interventionKey: "study.gemini.intervention",
    enrollmentKey: "study.gemini.enrollment",
    startDate: "2021",
    descKey: "study.gemini.desc",
    link: "https://clinicaltrials.gov/search?cond=Multiple%20Sclerosis&intr=Fenebrutinib",
  },
  {
    id: "hercules",
    titleKey: "study.hercules.title",
    sponsorKey: "study.hercules.sponsor",
    phaseKey: "study.hercules.phase",
    statusKey: "study.hercules.status",
    countryKeys: ["country.france", "country.germany", "country.italy", "country.spain", "country.uk", "country.netherlands"],
    targetKey: "study.hercules.target",
    interventionKey: "study.hercules.intervention",
    enrollmentKey: "study.hercules.enrollment",
    startDate: "2021",
    descKey: "study.hercules.desc",
    link: "https://clinicaltrials.gov/search?cond=Primary%20Progressive%20Multiple%20Sclerosis&intr=Tolebrutinib",
  },
  {
    id: "perseus",
    titleKey: "study.perseus.title",
    sponsorKey: "study.perseus.sponsor",
    phaseKey: "study.perseus.phase",
    statusKey: "study.perseus.status",
    countryKeys: ["country.france", "country.germany", "country.italy", "country.spain", "country.poland", "country.czech"],
    targetKey: "study.perseus.target",
    interventionKey: "study.perseus.intervention",
    enrollmentKey: "study.perseus.enrollment",
    startDate: "2021",
    descKey: "study.perseus.desc",
    link: "https://clinicaltrials.gov/search?cond=Secondary%20Progressive%20Multiple%20Sclerosis&intr=Tolebrutinib",
  },
  {
    id: "remyelination",
    titleKey: "study.remyelination.title",
    sponsorKey: "study.remyelination.sponsor",
    phaseKey: "study.remyelination.phase",
    statusKey: "study.remyelination.status",
    countryKeys: ["country.germany", "country.uk", "country.italy", "country.spain", "country.france"],
    targetKey: "study.remyelination.target",
    interventionKey: "study.remyelination.intervention",
    enrollmentKey: "study.remyelination.enrollment",
    startDate: "2020",
    descKey: "study.remyelination.desc",
    link: "https://clinicaltrials.gov/search?cond=Multiple%20Sclerosis&intr=Opicinumab",
  },
  {
    id: "mspaths",
    titleKey: "study.mspaths.title",
    sponsorKey: "study.mspaths.sponsor",
    phaseKey: "study.mspaths.phase",
    statusKey: "study.mspaths.status",
    countryKeys: ["country.germany", "country.uk", "country.italy", "country.netherlands", "country.belgium"],
    targetKey: "study.mspaths.target",
    interventionKey: "study.mspaths.intervention",
    enrollmentKey: "study.mspaths.enrollment",
    startDate: "2016",
    descKey: "study.mspaths.desc",
    link: "https://clinicaltrials.gov/search?cond=Multiple%20Sclerosis&term=MS+PATHS",
  },
];

const ClinicalStudiesSection = () => {
  const { t } = useLanguage();

  const getStatusBadgeVariant = (statusKey: string) => {
    const status = t(statusKey);
    if (status.toLowerCase().includes("recruiting") || status.toLowerCase().includes("regrutovanje")) {
      return "default";
    }
    return "secondary";
  };

  return (
    <section id="studije" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            {t("studies.title")}
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            {t("studies.description")}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {clinicalStudies.map((study) => (
            <Card key={study.id} className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex items-start justify-between gap-4">
                  <CardTitle className="text-lg leading-tight">{t(study.titleKey)}</CardTitle>
                  <Badge 
                    variant={getStatusBadgeVariant(study.statusKey)}
                    className="shrink-0"
                  >
                    {t(study.statusKey)}
                  </Badge>
                </div>
                <p className="text-sm text-muted-foreground">{t(study.sponsorKey)}</p>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-sm text-foreground">{t(study.descKey)}</p>

                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div className="flex items-center gap-2">
                    <FlaskConical className="h-4 w-4 text-primary" />
                    <span className="text-muted-foreground">{t("studies.phase")}</span>
                    <span className="font-medium">{t(study.phaseKey)}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Users className="h-4 w-4 text-primary" />
                    <span className="text-muted-foreground">{t("studies.participants")}</span>
                    <span className="font-medium">{t(study.enrollmentKey)}</span>
                  </div>
                </div>

                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <MapPin className="h-4 w-4 text-primary" />
                    <span className="text-sm text-muted-foreground">{t("studies.countries")}</span>
                  </div>
                  <div className="flex flex-wrap gap-1">
                    {study.countryKeys.map((countryKey, i) => (
                      <Badge key={i} variant="outline" className="text-xs">
                        {t(countryKey)}
                      </Badge>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t border-border flex flex-col sm:flex-row gap-3">
                  <div className="flex-1">
                    <p className="text-xs text-muted-foreground">
                      <span className="font-medium">{t("studies.targetPopulation")}</span> {t(study.targetKey)}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      <span className="font-medium">{t("studies.intervention")}</span> {t(study.interventionKey)}
                    </p>
                  </div>
                  <Button variant="outline" size="sm" asChild className="shrink-0">
                    <a href={study.link} target="_blank" rel="noopener noreferrer">
                      <ExternalLink className="h-4 w-4 mr-2" />
                      {t("studies.moreInfo")}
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
                <h3 className="font-semibold text-foreground mb-2">{t("studies.wantToParticipate")}</h3>
                <p className="text-sm text-muted-foreground">
                  {t("studies.participateText")}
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

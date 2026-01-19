import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { ExternalLink, Activity, Heart, Move } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

interface Exercise {
  nameKey: string;
  descKey: string;
  durationKey: string;
  frequencyKey: string;
  benefitKeys: string[];
  videoLinks?: { titleKey: string; url: string }[];
}

interface EdssLevel {
  scoreKey: string;
  descKey: string;
  mobilityKey: string;
  exercises: Exercise[];
}

const edssLevels: EdssLevel[] = [
  {
    scoreKey: "edss.1.score",
    descKey: "edss.1.desc",
    mobilityKey: "edss.1.mobility",
    exercises: [
      {
        nameKey: "exercise.1.aerobic.name",
        descKey: "exercise.1.aerobic.desc",
        durationKey: "exercise.1.aerobic.duration",
        frequencyKey: "exercise.1.aerobic.frequency",
        benefitKeys: ["exercise.1.aerobic.benefit1", "exercise.1.aerobic.benefit2", "exercise.1.aerobic.benefit3"],
        videoLinks: [
          { titleKey: "exercise.1.aerobic.video", url: "https://www.youtube.com/results?search_query=multiple+sclerosis+aerobic+exercise" },
        ],
      },
      {
        nameKey: "exercise.1.strength.name",
        descKey: "exercise.1.strength.desc",
        durationKey: "exercise.1.strength.duration",
        frequencyKey: "exercise.1.strength.frequency",
        benefitKeys: ["exercise.1.strength.benefit1", "exercise.1.strength.benefit2", "exercise.1.strength.benefit3"],
        videoLinks: [
          { titleKey: "exercise.1.strength.video", url: "https://www.youtube.com/results?search_query=multiple+sclerosis+strength+training" },
        ],
      },
      {
        nameKey: "exercise.1.hiit.name",
        descKey: "exercise.1.hiit.desc",
        durationKey: "exercise.1.hiit.duration",
        frequencyKey: "exercise.1.hiit.frequency",
        benefitKeys: ["exercise.1.hiit.benefit1", "exercise.1.hiit.benefit2", "exercise.1.hiit.benefit3"],
      },
      {
        nameKey: "exercise.1.yoga.name",
        descKey: "exercise.1.yoga.desc",
        durationKey: "exercise.1.yoga.duration",
        frequencyKey: "exercise.1.yoga.frequency",
        benefitKeys: ["exercise.1.yoga.benefit1", "exercise.1.yoga.benefit2", "exercise.1.yoga.benefit3"],
        videoLinks: [
          { titleKey: "exercise.1.yoga.video", url: "https://www.youtube.com/results?search_query=yoga+for+multiple+sclerosis" },
        ],
      },
    ],
  },
  {
    scoreKey: "edss.2.score",
    descKey: "edss.2.desc",
    mobilityKey: "edss.2.mobility",
    exercises: [
      {
        nameKey: "exercise.2.moderate.name",
        descKey: "exercise.2.moderate.desc",
        durationKey: "exercise.2.moderate.duration",
        frequencyKey: "exercise.2.moderate.frequency",
        benefitKeys: ["exercise.2.moderate.benefit1", "exercise.2.moderate.benefit2", "exercise.2.moderate.benefit3"],
        videoLinks: [
          { titleKey: "exercise.2.moderate.video", url: "https://www.youtube.com/results?search_query=MS+walking+exercises" },
        ],
      },
      {
        nameKey: "exercise.2.balance.name",
        descKey: "exercise.2.balance.desc",
        durationKey: "exercise.2.balance.duration",
        frequencyKey: "exercise.2.balance.frequency",
        benefitKeys: ["exercise.2.balance.benefit1", "exercise.2.balance.benefit2", "exercise.2.balance.benefit3"],
        videoLinks: [
          { titleKey: "exercise.2.balance.video", url: "https://www.youtube.com/results?search_query=multiple+sclerosis+balance+exercises" },
        ],
      },
      {
        nameKey: "exercise.2.functional.name",
        descKey: "exercise.2.functional.desc",
        durationKey: "exercise.2.functional.duration",
        frequencyKey: "exercise.2.functional.frequency",
        benefitKeys: ["exercise.2.functional.benefit1", "exercise.2.functional.benefit2"],
      },
      {
        nameKey: "exercise.2.taichi.name",
        descKey: "exercise.2.taichi.desc",
        durationKey: "exercise.2.taichi.duration",
        frequencyKey: "exercise.2.taichi.frequency",
        benefitKeys: ["exercise.2.taichi.benefit1", "exercise.2.taichi.benefit2", "exercise.2.taichi.benefit3"],
        videoLinks: [
          { titleKey: "exercise.2.taichi.video", url: "https://www.youtube.com/results?search_query=tai+chi+multiple+sclerosis" },
        ],
      },
    ],
  },
  {
    scoreKey: "edss.3.score",
    descKey: "edss.3.desc",
    mobilityKey: "edss.3.mobility",
    exercises: [
      {
        nameKey: "exercise.3.walking.name",
        descKey: "exercise.3.walking.desc",
        durationKey: "exercise.3.walking.duration",
        frequencyKey: "exercise.3.walking.frequency",
        benefitKeys: ["exercise.3.walking.benefit1", "exercise.3.walking.benefit2", "exercise.3.walking.benefit3"],
      },
      {
        nameKey: "exercise.3.aquatic.name",
        descKey: "exercise.3.aquatic.desc",
        durationKey: "exercise.3.aquatic.duration",
        frequencyKey: "exercise.3.aquatic.frequency",
        benefitKeys: ["exercise.3.aquatic.benefit1", "exercise.3.aquatic.benefit2", "exercise.3.aquatic.benefit3"],
        videoLinks: [
          { titleKey: "exercise.3.aquatic.video", url: "https://www.youtube.com/results?search_query=aquatic+exercises+multiple+sclerosis" },
        ],
      },
      {
        nameKey: "exercise.3.legs.name",
        descKey: "exercise.3.legs.desc",
        durationKey: "exercise.3.legs.duration",
        frequencyKey: "exercise.3.legs.frequency",
        benefitKeys: ["exercise.3.legs.benefit1", "exercise.3.legs.benefit2"],
      },
      {
        nameKey: "exercise.3.breathing.name",
        descKey: "exercise.3.breathing.desc",
        durationKey: "exercise.3.breathing.duration",
        frequencyKey: "exercise.3.breathing.frequency",
        benefitKeys: ["exercise.3.breathing.benefit1", "exercise.3.breathing.benefit2"],
      },
    ],
  },
  {
    scoreKey: "edss.4.score",
    descKey: "edss.4.desc",
    mobilityKey: "edss.4.mobility",
    exercises: [
      {
        nameKey: "exercise.4.walks.name",
        descKey: "exercise.4.walks.desc",
        durationKey: "exercise.4.walks.duration",
        frequencyKey: "exercise.4.walks.frequency",
        benefitKeys: ["exercise.4.walks.benefit1", "exercise.4.walks.benefit2"],
      },
      {
        nameKey: "exercise.4.chair.name",
        descKey: "exercise.4.chair.desc",
        durationKey: "exercise.4.chair.duration",
        frequencyKey: "exercise.4.chair.frequency",
        benefitKeys: ["exercise.4.chair.benefit1", "exercise.4.chair.benefit2"],
        videoLinks: [
          { titleKey: "exercise.4.chair.video", url: "https://www.youtube.com/results?search_query=chair+exercises+multiple+sclerosis" },
        ],
      },
      {
        nameKey: "exercise.4.recumbent.name",
        descKey: "exercise.4.recumbent.desc",
        durationKey: "exercise.4.recumbent.duration",
        frequencyKey: "exercise.4.recumbent.frequency",
        benefitKeys: ["exercise.4.recumbent.benefit1", "exercise.4.recumbent.benefit2"],
      },
      {
        nameKey: "exercise.4.stretching.name",
        descKey: "exercise.4.stretching.desc",
        durationKey: "exercise.4.stretching.duration",
        frequencyKey: "exercise.4.stretching.frequency",
        benefitKeys: ["exercise.4.stretching.benefit1", "exercise.4.stretching.benefit2"],
        videoLinks: [
          { titleKey: "exercise.4.stretching.video", url: "https://www.youtube.com/results?search_query=stretching+for+MS+patients" },
        ],
      },
    ],
  },
  {
    scoreKey: "edss.5.score",
    descKey: "edss.5.desc",
    mobilityKey: "edss.5.mobility",
    exercises: [
      {
        nameKey: "exercise.5.supported.name",
        descKey: "exercise.5.supported.desc",
        durationKey: "exercise.5.supported.duration",
        frequencyKey: "exercise.5.supported.frequency",
        benefitKeys: ["exercise.5.supported.benefit1"],
      },
      {
        nameKey: "exercise.5.transfer.name",
        descKey: "exercise.5.transfer.desc",
        durationKey: "exercise.5.transfer.duration",
        frequencyKey: "exercise.5.transfer.frequency",
        benefitKeys: ["exercise.5.transfer.benefit1", "exercise.5.transfer.benefit2"],
        videoLinks: [
          { titleKey: "exercise.5.transfer.video", url: "https://www.youtube.com/results?search_query=MS+transfer+exercises" },
        ],
      },
      {
        nameKey: "exercise.5.lying.name",
        descKey: "exercise.5.lying.desc",
        durationKey: "exercise.5.lying.duration",
        frequencyKey: "exercise.5.lying.frequency",
        benefitKeys: ["exercise.5.lying.benefit1"],
      },
      {
        nameKey: "exercise.5.arms.name",
        descKey: "exercise.5.arms.desc",
        durationKey: "exercise.5.arms.duration",
        frequencyKey: "exercise.5.arms.frequency",
        benefitKeys: ["exercise.5.arms.benefit1", "exercise.5.arms.benefit2"],
      },
    ],
  },
  {
    scoreKey: "edss.6.score",
    descKey: "edss.6.desc",
    mobilityKey: "edss.6.mobility",
    exercises: [
      {
        nameKey: "exercise.6.seated.name",
        descKey: "exercise.6.seated.desc",
        durationKey: "exercise.6.seated.duration",
        frequencyKey: "exercise.6.seated.frequency",
        benefitKeys: ["exercise.6.seated.benefit1", "exercise.6.seated.benefit2"],
        videoLinks: [
          { titleKey: "exercise.6.seated.video", url: "https://www.youtube.com/results?search_query=wheelchair+exercises+multiple+sclerosis" },
        ],
      },
      {
        nameKey: "exercise.6.passive.name",
        descKey: "exercise.6.passive.desc",
        durationKey: "exercise.6.passive.duration",
        frequencyKey: "exercise.6.passive.frequency",
        benefitKeys: ["exercise.6.passive.benefit1", "exercise.6.passive.benefit2"],
      },
      {
        nameKey: "exercise.6.standing.name",
        descKey: "exercise.6.standing.desc",
        durationKey: "exercise.6.standing.duration",
        frequencyKey: "exercise.6.standing.frequency",
        benefitKeys: ["exercise.6.standing.benefit1", "exercise.6.standing.benefit2"],
      },
      {
        nameKey: "exercise.6.armergometer.name",
        descKey: "exercise.6.armergometer.desc",
        durationKey: "exercise.6.armergometer.duration",
        frequencyKey: "exercise.6.armergometer.frequency",
        benefitKeys: ["exercise.6.armergometer.benefit1", "exercise.6.armergometer.benefit2"],
      },
    ],
  },
  {
    scoreKey: "edss.7.score",
    descKey: "edss.7.desc",
    mobilityKey: "edss.7.mobility",
    exercises: [
      {
        nameKey: "exercise.7.wheelchair.name",
        descKey: "exercise.7.wheelchair.desc",
        durationKey: "exercise.7.wheelchair.duration",
        frequencyKey: "exercise.7.wheelchair.frequency",
        benefitKeys: ["exercise.7.wheelchair.benefit1", "exercise.7.wheelchair.benefit2"],
        videoLinks: [
          { titleKey: "exercise.7.wheelchair.video", url: "https://www.youtube.com/results?search_query=exercises+for+wheelchair+users+MS" },
        ],
      },
      {
        nameKey: "exercise.7.assisted.name",
        descKey: "exercise.7.assisted.desc",
        durationKey: "exercise.7.assisted.duration",
        frequencyKey: "exercise.7.assisted.frequency",
        benefitKeys: ["exercise.7.assisted.benefit1", "exercise.7.assisted.benefit2"],
      },
      {
        nameKey: "exercise.7.respiratory.name",
        descKey: "exercise.7.respiratory.desc",
        durationKey: "exercise.7.respiratory.duration",
        frequencyKey: "exercise.7.respiratory.frequency",
        benefitKeys: ["exercise.7.respiratory.benefit1", "exercise.7.respiratory.benefit2"],
      },
      {
        nameKey: "exercise.7.positioning.name",
        descKey: "exercise.7.positioning.desc",
        durationKey: "exercise.7.positioning.duration",
        frequencyKey: "exercise.7.positioning.frequency",
        benefitKeys: ["exercise.7.positioning.benefit1", "exercise.7.positioning.benefit2"],
      },
    ],
  },
  {
    scoreKey: "edss.8.score",
    descKey: "edss.8.desc",
    mobilityKey: "edss.8.mobility",
    exercises: [
      {
        nameKey: "exercise.8.passiverom.name",
        descKey: "exercise.8.passiverom.desc",
        durationKey: "exercise.8.passiverom.duration",
        frequencyKey: "exercise.8.passiverom.frequency",
        benefitKeys: ["exercise.8.passiverom.benefit1", "exercise.8.passiverom.benefit2", "exercise.8.passiverom.benefit3"],
        videoLinks: [
          { titleKey: "exercise.8.passiverom.video", url: "https://www.youtube.com/results?search_query=passive+range+of+motion+exercises+MS" },
        ],
      },
      {
        nameKey: "exercise.8.bedpositioning.name",
        descKey: "exercise.8.bedpositioning.desc",
        durationKey: "exercise.8.bedpositioning.duration",
        frequencyKey: "exercise.8.bedpositioning.frequency",
        benefitKeys: ["exercise.8.bedpositioning.benefit1", "exercise.8.bedpositioning.benefit2"],
      },
      {
        nameKey: "exercise.8.breathing.name",
        descKey: "exercise.8.breathing.desc",
        durationKey: "exercise.8.breathing.duration",
        frequencyKey: "exercise.8.breathing.frequency",
        benefitKeys: ["exercise.8.breathing.benefit1", "exercise.8.breathing.benefit2"],
      },
      {
        nameKey: "exercise.8.sensory.name",
        descKey: "exercise.8.sensory.desc",
        durationKey: "exercise.8.sensory.duration",
        frequencyKey: "exercise.8.sensory.frequency",
        benefitKeys: ["exercise.8.sensory.benefit1", "exercise.8.sensory.benefit2"],
      },
    ],
  },
];

const ExercisesSection = () => {
  const { t } = useLanguage();

  return (
    <section id="vezbe" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            {t("exercises.title")}
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            {t("exercises.description")}
          </p>
        </div>

        <Tabs defaultValue={t("edss.1.score")} className="w-full">
          <TabsList className="flex flex-wrap justify-center gap-2 h-auto bg-transparent mb-8">
            {edssLevels.map((level) => (
              <TabsTrigger
                key={level.scoreKey}
                value={t(level.scoreKey)}
                className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
              >
                EDSS {t(level.scoreKey)}
              </TabsTrigger>
            ))}
          </TabsList>

          {edssLevels.map((level) => (
            <TabsContent key={level.scoreKey} value={t(level.scoreKey)}>
              <Card className="mb-6">
                <CardHeader>
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                    <CardTitle className="flex items-center gap-2">
                      <Activity className="h-5 w-5 text-primary" />
                      EDSS {t(level.scoreKey)}
                    </CardTitle>
                    <Badge variant="secondary">{t(level.mobilityKey)}</Badge>
                  </div>
                  <p className="text-muted-foreground">{t(level.descKey)}</p>
                </CardHeader>
              </Card>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {level.exercises.map((exercise, index) => (
                  <Card key={index} className="hover:shadow-lg transition-shadow">
                    <CardHeader>
                      <CardTitle className="text-lg flex items-center gap-2">
                        <Move className="h-4 w-4 text-primary" />
                        {t(exercise.nameKey)}
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <p className="text-sm text-muted-foreground">{t(exercise.descKey)}</p>
                      
                      <div className="flex flex-wrap gap-4 text-sm">
                        <div>
                          <span className="text-muted-foreground">{t("exercises.duration")} </span>
                          <span className="font-medium text-foreground">{t(exercise.durationKey)}</span>
                        </div>
                        <div>
                          <span className="text-muted-foreground">{t("exercises.frequency")} </span>
                          <span className="font-medium text-foreground">{t(exercise.frequencyKey)}</span>
                        </div>
                      </div>

                      <div className="flex flex-wrap gap-2">
                        {exercise.benefitKeys.map((benefitKey, i) => (
                          <Badge key={i} variant="outline" className="text-xs">
                            <Heart className="h-3 w-3 mr-1" />
                            {t(benefitKey)}
                          </Badge>
                        ))}
                      </div>

                      {exercise.videoLinks && exercise.videoLinks.length > 0 && (
                        <div className="pt-2 border-t border-border">
                          <p className="text-xs text-muted-foreground mb-2">{t("exercises.videoResources")}</p>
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
                                {t(link.titleKey)}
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

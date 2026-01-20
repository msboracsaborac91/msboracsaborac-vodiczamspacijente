import { useState, useMemo } from "react";
import { Search, X, Pill, Activity, Dumbbell, Leaf } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { useLanguage } from "@/contexts/LanguageContext";
import { ScrollArea } from "@/components/ui/scroll-area";

interface SearchResult {
  type: "symptom" | "medication" | "exercise" | "natural";
  title: string;
  description: string;
  section: string;
  sectionId: string;
}

const SearchDialog = () => {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const { t, language } = useLanguage();

  const searchData = useMemo(() => {
    const results: SearchResult[] = [];

    // Symptoms
    const symptomKeys = [
      "fatigue", "spasticity", "pain", "bladder", "vision", 
      "cognitive", "depression", "tremor", "speech", "sexual"
    ];
    
    symptomKeys.forEach(key => {
      results.push({
        type: "symptom",
        title: t(`symptom.${key}.name`),
        description: t(`symptom.${key}.desc`),
        section: t("symptoms.tab.symptoms"),
        sectionId: "simptomi"
      });
    });

    // DMT Medications
    const dmtKeys = [
      "alemtuzumab", "natalizumab", "ocrelizumab", "ofatumumab", 
      "cladribine", "dimethylfumarate", "fingolimod", "siponimod",
      "ozanimod", "glatiramer", "interferon1a", "interferon1b", "teriflunomide"
    ];
    
    dmtKeys.forEach(key => {
      const name = key.charAt(0).toUpperCase() + key.slice(1);
      results.push({
        type: "medication",
        title: name,
        description: t(`dmt.${key}`),
        section: t("symptoms.tab.dmt"),
        sectionId: "simptomi"
      });
    });

    // Symptom Medications
    const symptomMeds: Record<string, string[]> = {
      fatigue: ["amantadine", "modafinil", "methylphenidate"],
      spasticity: ["baclofen", "tizanidine", "botox", "gabapentin", "diazepam"],
      pain: ["gabapentin", "pregabalin", "duloxetine", "amitriptyline", "carbamazepine"],
      bladder: ["oxybutynin", "tolterodine", "mirabegron", "desmopressin"],
      vision: ["corticosteroids", "fampridine"],
      cognitive: ["donepezil", "memantine"],
      depression: ["sertraline", "escitalopram", "venlafaxine", "bupropion"],
      tremor: ["propranolol", "clonazepam", "ondansetron", "isoniazid"],
      speech: ["baclofen"],
      sexual: ["sildenafil", "tadalafil", "alprostadil"]
    };

    Object.entries(symptomMeds).forEach(([symptom, meds]) => {
      meds.forEach(med => {
        const name = med.charAt(0).toUpperCase() + med.slice(1);
        results.push({
          type: "medication",
          title: name,
          description: t(`symptom.${symptom}.med.${med}`),
          section: t(`symptom.${symptom}.name`),
          sectionId: "simptomi"
        });
      });
    });

    // Natural Remedies
    const naturalRemedies: Record<string, string[]> = {
      fatigue: ["ginseng", "coq10", "vitamind", "omega3", "aerobic"],
      spasticity: ["stretching", "magnesium", "acupuncture", "hydrotherapy", "massage"],
      pain: ["ala", "curcumin", "cbd", "tens", "meditation"],
      bladder: ["pelvic", "cranberry", "training", "caffeine"],
      vision: ["lutein", "bilberry", "omega3", "eyerest"],
      cognitive: ["ginkgo", "bacopa", "omega3dha", "rehab", "games"],
      depression: ["stjohnswort", "same", "therapy", "support", "exercise"],
      tremor: ["balance", "taichi", "proprioceptive", "occupational"],
      speech: ["speechtherapy", "swallowing", "diet", "facial"],
      sexual: ["maca", "larginine", "counseling", "pelvic"]
    };

    Object.entries(naturalRemedies).forEach(([symptom, remedies]) => {
      remedies.forEach(remedy => {
        results.push({
          type: "natural",
          title: remedy.charAt(0).toUpperCase() + remedy.slice(1).replace(/([A-Z])/g, ' $1'),
          description: t(`symptom.${symptom}.nat.${remedy}`),
          section: t(`symptom.${symptom}.name`),
          sectionId: "simptomi"
        });
      });
    });

    // Exercises by EDSS level
    for (let level = 1; level <= 8; level++) {
      const exerciseKeys: Record<number, string[]> = {
        1: ["aerobic", "strength", "hiit", "yoga"],
        2: ["moderate", "balance", "functional", "taichi"],
        3: ["walking", "aquatic", "seatedstrength", "gentleyoga"],
        4: ["assistedwalking", "pool", "seatedexercises", "stretching"],
        5: ["seated", "upperarm", "breathing", "gentlestretching"],
        6: ["wheelchair", "resistance", "seated", "flexibility"],
        7: ["chair", "passive", "respiratory", "rom"],
        8: ["bedexercises", "passiverom", "breathing", "positioning"]
      };

      const keys = exerciseKeys[level] || [];
      keys.forEach(key => {
        const nameKey = `exercise.${level}.${key}.name`;
        const descKey = `exercise.${level}.${key}.desc`;
        const name = t(nameKey);
        const desc = t(descKey);
        
        if (name !== nameKey) {
          results.push({
            type: "exercise",
            title: name,
            description: desc,
            section: `EDSS ${t(`edss.${level}.score`)}`,
            sectionId: "vezbe"
          });
        }
      });
    }

    return results;
  }, [t, language]);

  const filteredResults = useMemo(() => {
    if (!query.trim()) return [];
    
    const searchTerm = query.toLowerCase();
    return searchData.filter(
      item =>
        item.title.toLowerCase().includes(searchTerm) ||
        item.description.toLowerCase().includes(searchTerm)
    ).slice(0, 20);
  }, [query, searchData]);

  const handleResultClick = (sectionId: string) => {
    setOpen(false);
    setQuery("");
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const getIcon = (type: SearchResult["type"]) => {
    switch (type) {
      case "symptom":
        return <Activity className="h-4 w-4 text-destructive" />;
      case "medication":
        return <Pill className="h-4 w-4 text-primary" />;
      case "exercise":
        return <Dumbbell className="h-4 w-4 text-chart-2" />;
      case "natural":
        return <Leaf className="h-4 w-4 text-chart-1" />;
    }
  };

  const getTypeLabel = (type: SearchResult["type"]) => {
    switch (type) {
      case "symptom":
        return language === "sr" ? "Simptom" : "Symptom";
      case "medication":
        return language === "sr" ? "Lek" : "Medication";
      case "exercise":
        return language === "sr" ? "Vežba" : "Exercise";
      case "natural":
        return language === "sr" ? "Prirodni lek" : "Natural remedy";
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="ghost" size="icon" className="h-9 w-9">
          <Search className="h-4 w-4" />
          <span className="sr-only">{language === "sr" ? "Pretraga" : "Search"}</span>
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[500px] p-0">
        <DialogHeader className="p-4 pb-0">
          <DialogTitle className="text-lg">
            {language === "sr" ? "Pretraga" : "Search"}
          </DialogTitle>
        </DialogHeader>
        <div className="p-4 pt-2">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder={language === "sr" ? "Pretražite simptome, lekove, vežbe..." : "Search symptoms, medications, exercises..."}
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="pl-9 pr-9"
              autoFocus
            />
            {query && (
              <Button
                variant="ghost"
                size="icon"
                className="absolute right-1 top-1/2 -translate-y-1/2 h-7 w-7"
                onClick={() => setQuery("")}
              >
                <X className="h-4 w-4" />
              </Button>
            )}
          </div>
        </div>
        
        {query && (
          <ScrollArea className="max-h-[400px] px-4 pb-4">
            {filteredResults.length > 0 ? (
              <div className="space-y-2">
                {filteredResults.map((result, index) => (
                  <button
                    key={`${result.type}-${result.title}-${index}`}
                    className="w-full text-left p-3 rounded-lg border border-border hover:bg-accent transition-colors"
                    onClick={() => handleResultClick(result.sectionId)}
                  >
                    <div className="flex items-start gap-3">
                      <div className="mt-0.5">{getIcon(result.type)}</div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="font-medium text-sm truncate">{result.title}</span>
                          <span className="text-xs px-1.5 py-0.5 rounded bg-muted text-muted-foreground">
                            {getTypeLabel(result.type)}
                          </span>
                        </div>
                        <p className="text-xs text-muted-foreground mt-1 line-clamp-2">
                          {result.description}
                        </p>
                        <p className="text-xs text-primary mt-1">
                          {result.section}
                        </p>
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            ) : (
              <p className="text-center text-muted-foreground py-8">
                {language === "sr" ? "Nema rezultata za" : "No results for"} "{query}"
              </p>
            )}
          </ScrollArea>
        )}
        
        {!query && (
          <div className="px-4 pb-4 text-center text-sm text-muted-foreground">
            {language === "sr" 
              ? "Unesite pojam za pretragu simptoma, lekova ili vežbi"
              : "Enter a term to search symptoms, medications, or exercises"
            }
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
};

export default SearchDialog;

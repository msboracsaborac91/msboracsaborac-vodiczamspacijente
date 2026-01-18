import { Button } from "@/components/ui/button";
import { useLanguage } from "@/contexts/LanguageContext";
import { Globe } from "lucide-react";

const LanguageSwitcher = () => {
  const { language, setLanguage } = useLanguage();

  return (
    <div className="flex items-center gap-1">
      <Globe className="h-4 w-4 text-muted-foreground" />
      <Button
        variant={language === "sr" ? "default" : "ghost"}
        size="sm"
        onClick={() => setLanguage("sr")}
        className="px-2 h-7 text-xs"
      >
        SR
      </Button>
      <Button
        variant={language === "en" ? "default" : "ghost"}
        size="sm"
        onClick={() => setLanguage("en")}
        className="px-2 h-7 text-xs"
      >
        EN
      </Button>
    </div>
  );
};

export default LanguageSwitcher;

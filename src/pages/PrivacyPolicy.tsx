import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/contexts/LanguageContext";

const PrivacyPolicy = () => {
  const { t, language } = useLanguage();
  
  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        <Link to="/">
          <Button variant="ghost" className="mb-6">
            <ArrowLeft className="h-4 w-4 mr-2" />
            {t("privacy.backHome")}
          </Button>
        </Link>

        <h1 className="text-3xl font-bold text-foreground mb-8">{t("privacy.title")}</h1>
        
        <div className="prose prose-slate max-w-none space-y-6 text-muted-foreground">
          <p className="text-sm">{t("privacy.lastModified")} {new Date().toLocaleDateString(language === 'sr' ? 'sr-RS' : 'en-US')}</p>

          <section className="space-y-4">
            <h2 className="text-xl font-semibold text-foreground">{t("privacy.intro.title")}</h2>
            <p>{t("privacy.intro.text")}</p>
          </section>

          <section className="space-y-4">
            <h2 className="text-xl font-semibold text-foreground">{t("privacy.dataCollected.title")}</h2>
            <p>{t("privacy.dataCollected.text")}</p>
            <ul className="list-disc pl-6 space-y-2">
              <li><strong>{t("privacy.dataCollected.auto")}</strong> {t("privacy.dataCollected.autoDesc")}</li>
              <li><strong>{t("privacy.dataCollected.cookies")}</strong> {t("privacy.dataCollected.cookiesDesc")}</li>
            </ul>
          </section>

          <section className="space-y-4">
            <h2 className="text-xl font-semibold text-foreground">{t("privacy.dataUsage.title")}</h2>
            <p>{t("privacy.dataUsage.text")}</p>
            <ul className="list-disc pl-6 space-y-2">
              <li>{t("privacy.dataUsage.item1")}</li>
              <li>{t("privacy.dataUsage.item2")}</li>
              <li>{t("privacy.dataUsage.item3")}</li>
            </ul>
          </section>

          <section className="space-y-4">
            <h2 className="text-xl font-semibold text-foreground">{t("privacy.adsense.title")}</h2>
            <p>
              {t("privacy.adsense.text")}{" "}
              <a href="https://www.google.com/settings/ads" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">
                {t("privacy.adsense.link")}
              </a>.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-xl font-semibold text-foreground">{t("privacy.thirdParty.title")}</h2>
            <p>{t("privacy.thirdParty.text")}</p>
          </section>

          <section className="space-y-4">
            <h2 className="text-xl font-semibold text-foreground">{t("privacy.rights.title")}</h2>
            <p>{t("privacy.rights.text")}</p>
            <ul className="list-disc pl-6 space-y-2">
              <li>{t("privacy.rights.item1")}</li>
              <li>{t("privacy.rights.item2")}</li>
              <li>{t("privacy.rights.item3")}</li>
              <li>{t("privacy.rights.item4")}</li>
            </ul>
          </section>

          <section className="space-y-4">
            <h2 className="text-xl font-semibold text-foreground">{t("privacy.security.title")}</h2>
            <p>{t("privacy.security.text")}</p>
          </section>

          <section className="space-y-4">
            <h2 className="text-xl font-semibold text-foreground">{t("privacy.medical.title")}</h2>
            <p>{t("privacy.medical.text")}</p>
          </section>

          <section className="space-y-4">
            <h2 className="text-xl font-semibold text-foreground">{t("privacy.contact.title")}</h2>
            <p>
              {t("privacy.contact.text")}{" "}
              <a href="https://msplatforma.org.rs/contact/" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">
                {t("privacy.contact.link")}
              </a>.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-xl font-semibold text-foreground">{t("privacy.changes.title")}</h2>
            <p>{t("privacy.changes.text")}</p>
          </section>
        </div>
      </div>
    </div>
  );
};

export default PrivacyPolicy;

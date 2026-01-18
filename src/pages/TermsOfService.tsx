import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/contexts/LanguageContext";

const TermsOfService = () => {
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

        <h1 className="text-3xl font-bold text-foreground mb-8">{t("terms.title")}</h1>
        
        <div className="prose prose-slate max-w-none space-y-6 text-muted-foreground">
          <p className="text-sm">{t("privacy.lastModified")} {new Date().toLocaleDateString(language === 'sr' ? 'sr-RS' : 'en-US')}</p>

          <section className="space-y-4">
            <h2 className="text-xl font-semibold text-foreground">{t("terms.acceptance.title")}</h2>
            <p>{t("terms.acceptance.text")}</p>
          </section>

          <section className="space-y-4">
            <h2 className="text-xl font-semibold text-foreground">{t("terms.purpose.title")}</h2>
            <p>{t("terms.purpose.text")}</p>
          </section>

          <section className="space-y-4">
            <h2 className="text-xl font-semibold text-foreground">{t("terms.medical.title")}</h2>
            <p><strong>{t("terms.medical.important")}</strong> {t("terms.medical.text")}</p>
            <ul className="list-disc pl-6 space-y-2">
              <li>{t("terms.medical.item1")}</li>
              <li>{t("terms.medical.item2")}</li>
              <li>{t("terms.medical.item3")}</li>
              <li>{t("terms.medical.item4")}</li>
            </ul>
          </section>

          <section className="space-y-4">
            <h2 className="text-xl font-semibold text-foreground">{t("terms.ip.title")}</h2>
            <p>{t("terms.ip.text")}</p>
          </section>

          <section className="space-y-4">
            <h2 className="text-xl font-semibold text-foreground">{t("terms.links.title")}</h2>
            <p>{t("terms.links.text")}</p>
          </section>

          <section className="space-y-4">
            <h2 className="text-xl font-semibold text-foreground">{t("terms.liability.title")}</h2>
            <p>{t("terms.liability.text")}</p>
          </section>

          <section className="space-y-4">
            <h2 className="text-xl font-semibold text-foreground">{t("terms.advertising.title")}</h2>
            <p>{t("terms.advertising.text")}</p>
          </section>

          <section className="space-y-4">
            <h2 className="text-xl font-semibold text-foreground">{t("terms.changes.title")}</h2>
            <p>{t("terms.changes.text")}</p>
          </section>

          <section className="space-y-4">
            <h2 className="text-xl font-semibold text-foreground">{t("terms.law.title")}</h2>
            <p>{t("terms.law.text")}</p>
          </section>

          <section className="space-y-4">
            <h2 className="text-xl font-semibold text-foreground">{t("terms.contact.title")}</h2>
            <p>
              {t("terms.contact.text")}{" "}
              <a href="https://msplatforma.org.rs/contact/" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">
                {t("privacy.contact.link")}
              </a>.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
};

export default TermsOfService;

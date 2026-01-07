import { Heart, ExternalLink, Mail, Phone } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import msLogo from "@/assets/ms-logo.jpg";

const Footer = () => {
  const { t } = useLanguage();

  const usefulLinks = [
    { label: "MS Platforma Srbije", url: "https://msplatforma.org.rs/" },
    { label: "Atlas of MS", url: "https://www.atlasofms.org/" },
    { label: "EMSP - European MS Platform", url: "https://emsp.org/" },
    { label: "MS International Federation", url: "https://www.msif.org/" },
    { label: "ClinicalTrials.gov", url: "https://clinicaltrials.gov/" },
  ];

  return (
    <footer id="kontakt" className="bg-foreground text-background py-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <img src={msLogo} alt="MS Borac Saborac" className="h-12 w-auto rounded-lg" />
              <div>
                <span className="text-lg font-bold">MS Borac Saborac</span>
                <span className="flex items-center text-sm opacity-80">
                  {t("footer.forPatients")} <Heart className="h-3 w-3 ml-1 text-primary" />
                </span>
              </div>
            </div>
            <p className="text-sm opacity-80 mb-4">
              {t("footer.description")}
            </p>
            <p className="text-xs opacity-60">
              <strong>{t("footer.disclaimer")}</strong> {t("footer.disclaimerText")}
            </p>
          </div>

          <div>
            <h3 className="font-semibold mb-4">{t("footer.usefulLinks")}</h3>
            <ul className="space-y-2">
              {usefulLinks.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm opacity-80 hover:opacity-100 hover:text-primary transition-colors flex items-center gap-2"
                  >
                    <ExternalLink className="h-3 w-3" />
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4">{t("footer.emergencyContacts")}</h3>
            <div className="space-y-3">
              <div className="text-sm">
                <p className="font-medium mb-1">MS Platforma Srbije</p>
                <a 
                  href="https://msplatforma.org.rs/contact/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="opacity-80 hover:opacity-100 flex items-center gap-2"
                >
                  <Mail className="h-4 w-4" />
                  {t("footer.contactForm")}
                </a>
              </div>
              <div className="text-sm">
                <p className="font-medium mb-1">Klinika za Neurologiju VMA</p>
                <div className="opacity-80">
                  <p>MS Centar, Beograd</p>
                  <a href="tel:+381113608515" className="hover:opacity-100 flex items-center gap-2">
                    <Phone className="h-4 w-4" />
                    +381 11 360 8515
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-background/20 pt-6">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-sm opacity-60">
              © {new Date().getFullYear()} MS Borac Saborac. {t("footer.allRightsReserved")}
            </p>
            <div className="flex items-center gap-4 flex-wrap justify-center">
              <a href="/politika-privatnosti" className="text-sm opacity-60 hover:opacity-100 hover:text-primary transition-colors">{t("footer.privacyPolicy")}</a>
              <a href="/uslovi-koriscenja" className="text-sm opacity-60 hover:opacity-100 hover:text-primary transition-colors">{t("footer.termsOfService")}</a>
              <a href="#o-bolesti" className="text-sm opacity-60 hover:opacity-100">{t("footer.aboutDisease")}</a>
              <a href="#simptomi" className="text-sm opacity-60 hover:opacity-100">{t("footer.therapy")}</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

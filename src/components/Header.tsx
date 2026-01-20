import { useState } from "react";
import { Menu, X, Heart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/contexts/LanguageContext";
import LanguageSwitcher from "@/components/LanguageSwitcher";
import SearchDialog from "@/components/SearchDialog";
import msLogo from "@/assets/ms-logo.jpg";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { t } = useLanguage();

  const navLinks = [
    { href: "#o-bolesti", label: t("nav.about") },
    { href: "#statistika", label: t("nav.statistics") },
    { href: "#simptomi", label: t("nav.symptoms") },
    { href: "#vezbe", label: t("nav.exercises") },
    { href: "#studije", label: t("nav.studies") },
    { href: "#kontakt", label: t("nav.contact") },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16 md:h-20">
          <a href="#" className="flex items-center gap-3">
            <img src={msLogo} alt="MS Borac Saborac" className="h-12 w-auto rounded-lg" />
            <div className="hidden sm:block">
              <span className="text-lg font-bold text-primary">MS Borac</span>
              <span className="flex items-center text-sm text-muted-foreground">
                Saborac <Heart className="h-3 w-3 ml-1 text-primary" />
              </span>
            </div>
          </a>

          <nav className="hidden lg:flex items-center gap-6">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-foreground/80 hover:text-primary transition-colors"
              >
                {link.label}
              </a>
            ))}
            <SearchDialog />
            <LanguageSwitcher />
          </nav>

          <div className="flex items-center gap-2 lg:hidden">
            <SearchDialog />
            <LanguageSwitcher />
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </Button>
          </div>
        </div>

        {isMenuOpen && (
          <nav className="lg:hidden py-4 border-t border-border">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="block py-3 text-sm font-medium text-foreground/80 hover:text-primary transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                {link.label}
              </a>
            ))}
          </nav>
        )}
      </div>
    </header>
  );
};

export default Header;

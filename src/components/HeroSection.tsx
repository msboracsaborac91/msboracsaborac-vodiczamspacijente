import { Heart, Users, Brain } from "lucide-react";
import { Button } from "@/components/ui/button";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center bg-gradient-to-br from-primary via-primary to-primary/90 pt-20">
      <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg%20width%3D%2260%22%20height%3D%2260%22%20viewBox%3D%220%200%2060%2060%22%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%3E%3Cg%20fill%3D%22none%22%20fill-rule%3D%22evenodd%22%3E%3Cg%20fill%3D%22%23ffffff%22%20fill-opacity%3D%220.05%22%3E%3Cpath%20d%3D%22M36%2034v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6%2034v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6%204V0H4v4H0v2h4v4h2V6h4V4H6z%22/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')] opacity-30" />
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 bg-primary-foreground/10 rounded-full px-4 py-2 mb-6">
            <Heart className="h-4 w-4 text-primary-foreground" />
            <span className="text-sm font-medium text-primary-foreground">Podrška za pacijente sa multiplom sklerozom</span>
          </div>
          
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-primary-foreground mb-6 leading-tight">
            Multipla Skleroza<br />
            <span className="text-primary-foreground/90">Vodič za Pacijente u Srbiji</span>
          </h1>
          
          <p className="text-lg md:text-xl text-primary-foreground/90 mb-8 max-w-2xl mx-auto">
            Sveobuhvatan resurs sa informacijama o lekovima, prirodnim lekovima, vežbama i kliničkim studijama za osobe koje žive sa MS
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <Button size="lg" variant="secondary" asChild>
              <a href="#simptomi">Simptomi i Terapija</a>
            </Button>
            <Button size="lg" variant="outline" className="border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10" asChild>
              <a href="#vezbe">Vežbe po EDSS Skali</a>
            </Button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-3xl mx-auto">
            <div className="bg-primary-foreground/10 backdrop-blur-sm rounded-xl p-6">
              <Users className="h-8 w-8 text-primary-foreground mx-auto mb-3" />
              <div className="text-3xl font-bold text-primary-foreground">11.972</div>
              <div className="text-sm text-primary-foreground/80">Pacijenata u Srbiji</div>
            </div>
            <div className="bg-primary-foreground/10 backdrop-blur-sm rounded-xl p-6">
              <Brain className="h-8 w-8 text-primary-foreground mx-auto mb-3" />
              <div className="text-3xl font-bold text-primary-foreground">20</div>
              <div className="text-sm text-primary-foreground/80">Specijalista Neurologa</div>
            </div>
            <div className="bg-primary-foreground/10 backdrop-blur-sm rounded-xl p-6">
              <Heart className="h-8 w-8 text-primary-foreground mx-auto mb-3" />
              <div className="text-3xl font-bold text-primary-foreground">300</div>
              <div className="text-sm text-primary-foreground/80">Novih Dijagnoza Godišnje</div>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-background to-transparent" />
    </section>
  );
};

export default HeroSection;

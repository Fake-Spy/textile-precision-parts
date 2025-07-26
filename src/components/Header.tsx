import { Button } from "@/components/ui/button";

const Header = () => {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header className="fixed top-0 w-full bg-background/80 backdrop-blur-md border-b border-border/50 z-50 shadow-elegant">
      <div className="container mx-auto px-6 py-5 flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-gradient-luxury rounded-lg flex items-center justify-center shadow-lg">
            <span className="text-luxury-foreground font-bold text-lg font-serif">SK</span>
          </div>
          <span className="text-2xl font-serif font-medium text-foreground">Sai Krupa Engineering Works</span>
        </div>
        
        <nav className="hidden md:flex items-center space-x-10">
          <button 
            onClick={() => scrollToSection('home')}
            className="text-foreground hover:text-luxury transition-all duration-300 font-medium relative after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-luxury after:transition-all after:duration-300 hover:after:w-full"
          >
            Home
          </button>
          <button 
            onClick={() => scrollToSection('products')}
            className="text-foreground hover:text-luxury transition-all duration-300 font-medium relative after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-luxury after:transition-all after:duration-300 hover:after:w-full"
          >
            Products
          </button>
          <button 
            onClick={() => scrollToSection('about')}
            className="text-foreground hover:text-luxury transition-all duration-300 font-medium relative after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-luxury after:transition-all after:duration-300 hover:after:w-full"
          >
            About
          </button>
          <button 
            onClick={() => scrollToSection('contact')}
            className="text-foreground hover:text-luxury transition-all duration-300 font-medium relative after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-luxury after:transition-all after:duration-300 hover:after:w-full"
          >
            Contact
          </button>
        </nav>
        
        <Button 
          onClick={() => scrollToSection('contact')}
          variant="luxury"
          size="lg"
        >
          Get Quote
        </Button>
      </div>
    </header>
  );
};

export default Header;
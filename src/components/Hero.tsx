import { Button } from "@/components/ui/button";
import heroImage from "@/assets/hero-manufacturing.jpg";

const Hero = () => {
  const scrollToContact = () => {
    const element = document.getElementById('contact');
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToProducts = () => {
    const element = document.getElementById('products');
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center overflow-hidden">
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat scale-105 transition-transform duration-1000"
        style={{ backgroundImage: `url(${heroImage})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-primary/90 via-primary/80 to-premium/85"></div>
      </div>
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-5xl animate-fade-in">
          <h1 className="text-6xl md:text-8xl font-serif font-bold text-primary-foreground mb-8 leading-[0.9]">
            Precision Pulleys for 
            <span className="block text-luxury bg-gradient-luxury bg-clip-text text-transparent"> Textile Machinery</span>
          </h1>
          <p className="text-xl md:text-3xl text-primary-foreground/90 mb-12 max-w-3xl font-light leading-relaxed">
            Manufacturing high-quality pulleys and precision components for the textile industry. 
            Trusted by manufacturers worldwide for over 25 years.
          </p>
          <div className="flex flex-col sm:flex-row gap-6 animate-slide-up">
            <Button 
              size="lg"
              variant="luxury"
              onClick={scrollToContact}
              className="text-lg px-12 py-8 font-semibold"
            >
              Request Quote
            </Button>
            <Button 
              size="lg"
              variant="outline"
              onClick={scrollToProducts}
              className="border-2 border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10 hover:border-primary-foreground text-lg px-12 py-8 font-semibold backdrop-blur-sm"
            >
              View Products
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
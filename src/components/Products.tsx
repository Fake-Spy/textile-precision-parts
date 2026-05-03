import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import pulleysImage from "@/assets/Bush-Pulley.jpg";
import pulleysImage1 from "@/assets/Corner-Pulley.jpg";
import bearingsImage from "@/assets/bearings.jpg";
import componentsImage from "@/assets/components.jpg";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

const Products = () => {
  const { elementRef: titleRef, isVisible: titleVisible } = useScrollAnimation();
  const { elementRef: gridRef, isVisible: gridVisible } = useScrollAnimation();

  const products = [
    {
      title: "Bush Pulleys",
      description: "High-precision V-belt pulleys designed for optimal power transmission in textile machinery",
      image: pulleysImage,
      features: ["Single groove pulleys", "Multiple groove pulleys", "Variable pitch pulleys", "Custom specifications"]
    },
    {
      title: "Corner Pulleys",
      description: "High-precision V-belt pulleys designed for optimal power transmission in textile machinery",
      image: pulleysImage1,
      features: ["Single groove pulleys", "Multiple groove pulleys", "Variable pitch pulleys", "Custom specifications"]
    },
    {
      title: "Corner Pulleys",
      description: "Accurate timing belt pulleys ensuring precise synchronization in textile manufacturing processes",
      image: bearingsImage,
      features: ["HTD profile pulleys", "AT profile pulleys", "STD profile pulleys", "Custom tooth profiles"]
    },
    {
      title: "Flat Belt Pulleys",
      description: "Smooth surface flat belt pulleys for consistent power transmission and reduced slip",
      image: componentsImage,
      features: ["Cast iron pulleys", "Steel pulleys", "Crowned pulleys", "Lagged pulleys"]
    }
  ];

  return (
    <section id="products" className="py-24 bg-gradient-subtle overflow-hidden">
      <div className="container mx-auto px-6">
        <div 
          ref={titleRef}
          className={`text-center mb-20 scroll-fade-in ${titleVisible ? 'in-view' : ''}`}
        >
          <h2 className="text-5xl md:text-6xl font-serif font-bold text-foreground mb-6">Our Premium Pulleys</h2>
          <p className="text-xl md:text-2xl text-muted-foreground max-w-4xl mx-auto leading-relaxed font-light">
            Precision-engineered pulleys designed for optimal performance in textile machinery. 
            Each product is crafted with meticulous attention to detail and quality.
          </p>
        </div>
        
        <div 
          ref={gridRef}
          className={`grid md:grid-cols-3 gap-10 scroll-scale ${gridVisible ? 'in-view' : ''}`}
        >
          {products.map((product, index) => {
            const animationClass = index % 2 === 0 ? 'scroll-slide-left' : 'scroll-slide-right';
            
            return (
            <Card 
              key={index} 
              className={`group overflow-hidden shadow-elegant hover:shadow-luxury transition-all duration-500 transform hover:scale-[1.02] bg-card/50 backdrop-blur-sm border-0 ${animationClass} ${gridVisible ? 'in-view' : ''}`}
              style={{ transitionDelay: `${index * 200}ms` }}
            >
              <div className="aspect-[4/3] overflow-hidden">
                <img 
                  src={product.image}
                  alt={product.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              </div>
              <CardHeader className="p-8">
                <CardTitle className="text-2xl font-serif font-semibold group-hover:text-luxury transition-colors duration-300">{product.title}</CardTitle>
                <CardDescription className="text-muted-foreground leading-relaxed">
                  {product.description}
                </CardDescription>
              </CardHeader>
              <CardContent className="px-8 pb-8">
                <ul className="space-y-3">
                  {product.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center text-muted-foreground group-hover:text-foreground transition-colors duration-300">
                      <span className="w-2 h-2 bg-luxury rounded-full mr-3 flex-shrink-0"></span>
                      {feature}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          )})}
        </div>
      </div>
    </section>
  );
};

export default Products;
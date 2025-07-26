import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import pulleysImage from "@/assets/pulleys.jpg";
import bearingsImage from "@/assets/bearings.jpg";
import componentsImage from "@/assets/components.jpg";

const Products = () => {
  const products = [
    {
      title: "V-Belt Pulleys",
      description: "High-precision V-belt pulleys designed for optimal power transmission in textile machinery",
      image: pulleysImage,
      features: ["Single groove pulleys", "Multiple groove pulleys", "Variable pitch pulleys", "Custom specifications"]
    },
    {
      title: "Timing Belt Pulleys",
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
    <section id="products" className="py-20 bg-steel">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-steel-foreground mb-4">
            Our Pulley Range
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Comprehensive selection of precision pulleys designed specifically for textile machinery applications
          </p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8">
          {products.map((product, index) => (
            <Card key={index} className="overflow-hidden group hover:shadow-lg transition-shadow">
              <div className="aspect-[4/3] overflow-hidden">
                <img 
                  src={product.image}
                  alt={product.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <CardHeader>
                <CardTitle className="text-2xl">{product.title}</CardTitle>
                <CardDescription className="text-base">
                  {product.description}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  {product.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center">
                      <div className="w-2 h-2 bg-primary rounded-full mr-3"></div>
                      <span className="text-muted-foreground">{feature}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Products;
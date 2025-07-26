const About = () => {
  const stats = [
    { number: "20+", label: "Years Experience" },
    { number: "500+", label: "Clients Served" },
    { number: "10,000+", label: "Parts Manufactured" },
    { number: "99.8%", label: "Quality Rating" }
  ];

  return (
    <section id="about" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
              Precision Engineering for Textile Excellence
            </h2>
            <div className="space-y-4 text-lg text-muted-foreground">
              <p>
                With over two decades of experience in mechanical manufacturing, we specialize in 
                producing high-precision components for the textile industry. Our state-of-the-art 
                facility combines traditional craftsmanship with modern CNC technology.
              </p>
              <p>
                Every component we manufacture undergoes rigorous quality control to ensure it meets 
                the demanding requirements of textile machinery operations. From small-batch custom 
                orders to large-scale production runs, we deliver excellence every time.
              </p>
              <p>
                Our experienced engineering team works closely with clients to develop solutions 
                that optimize machinery performance and reduce downtime, helping textile manufacturers 
                stay competitive in today's market.
              </p>
            </div>
          </div>
          
          <div className="grid grid-cols-2 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-4xl md:text-5xl font-bold text-primary mb-2">
                  {stat.number}
                </div>
                <div className="text-muted-foreground font-medium">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
        
        <div className="mt-16 grid md:grid-cols-3 gap-8">
          <div className="text-center">
            <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <div className="w-8 h-8 bg-primary rounded"></div>
            </div>
            <h3 className="text-xl font-semibold mb-2">Quality Assurance</h3>
            <p className="text-muted-foreground">
              ISO certified manufacturing processes with comprehensive quality control at every stage
            </p>
          </div>
          
          <div className="text-center">
            <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <div className="w-8 h-8 bg-accent rounded"></div>
            </div>
            <h3 className="text-xl font-semibold mb-2">Custom Solutions</h3>
            <p className="text-muted-foreground">
              Tailored manufacturing solutions to meet your specific textile machinery requirements
            </p>
          </div>
          
          <div className="text-center">
            <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <div className="w-8 h-8 bg-industrial rounded"></div>
            </div>
            <h3 className="text-xl font-semibold mb-2">Fast Delivery</h3>
            <p className="text-muted-foreground">
              Rapid turnaround times to minimize your production downtime and maximize efficiency
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
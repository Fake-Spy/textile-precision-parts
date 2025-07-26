const About = () => {
  const stats = [
    { number: "25+", label: "Years Experience" },
    { number: "500+", label: "Clients Served" },
    { number: "15,000+", label: "Pulleys Manufactured" },
    { number: "99.8%", label: "Quality Rating" }
  ];

  return (
    <section id="about" className="py-28 bg-gradient-to-b from-background to-muted/30">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="animate-fade-in">
            <h2 className="text-5xl md:text-6xl font-serif font-bold text-foreground mb-8">
              25+ Years of Excellence
            </h2>
            <div className="space-y-6 text-xl text-muted-foreground font-light leading-relaxed">
              <p>
                Sai Krupa Engineering Works has been at the forefront of precision engineering 
                in the textile industry for over two decades. Our commitment to quality and 
                innovation has made us a trusted partner for textile manufacturers worldwide.
              </p>
              <p>
                With state-of-the-art manufacturing facilities and a team of skilled engineers, 
                we deliver pulleys that meet the highest standards of precision and durability.
              </p>
              <p>
                Our experienced engineering team works closely with clients to develop pulley solutions 
                that optimize machinery performance and reduce downtime, helping textile manufacturers 
                stay competitive in today's market.
              </p>
            </div>
          </div>
          
          <div className="grid grid-cols-2 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center group">
                <div className="text-4xl md:text-5xl font-serif font-bold bg-gradient-luxury bg-clip-text text-transparent mb-3 group-hover:animate-luxury-glow transition-all duration-300">
                  {stat.number}
                </div>
                <div className="text-muted-foreground font-medium">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
        
        <div className="mt-20 grid md:grid-cols-3 gap-10">
          <div className="group text-center p-8 shadow-elegant hover:shadow-luxury transition-all duration-500 transform hover:scale-[1.02] bg-card/70 backdrop-blur-sm rounded-xl animate-slide-up">
            <div className="w-16 h-16 bg-gradient-luxury rounded-xl flex items-center justify-center mx-auto mb-6 group-hover:animate-luxury-glow transition-all duration-300">
              <span className="text-3xl">🏆</span>
            </div>
            <h3 className="text-2xl font-serif font-semibold text-foreground mb-4 group-hover:text-luxury transition-colors duration-300">Quality Assurance</h3>
            <p className="text-muted-foreground leading-relaxed">
              Rigorous quality control processes ensure every pulley meets international standards.
            </p>
          </div>
          
          <div className="group text-center p-8 shadow-elegant hover:shadow-luxury transition-all duration-500 transform hover:scale-[1.02] bg-card/70 backdrop-blur-sm rounded-xl animate-slide-up" style={{ animationDelay: '200ms' }}>
            <div className="w-16 h-16 bg-gradient-luxury rounded-xl flex items-center justify-center mx-auto mb-6 group-hover:animate-luxury-glow transition-all duration-300">
              <span className="text-3xl">⚙️</span>
            </div>
            <h3 className="text-2xl font-serif font-semibold text-foreground mb-4 group-hover:text-luxury transition-colors duration-300">Custom Solutions</h3>
            <p className="text-muted-foreground leading-relaxed">
              Tailored pulley designs to meet specific requirements and applications.
            </p>
          </div>
          
          <div className="group text-center p-8 shadow-elegant hover:shadow-luxury transition-all duration-500 transform hover:scale-[1.02] bg-card/70 backdrop-blur-sm rounded-xl animate-slide-up" style={{ animationDelay: '400ms' }}>
            <div className="w-16 h-16 bg-gradient-luxury rounded-xl flex items-center justify-center mx-auto mb-6 group-hover:animate-luxury-glow transition-all duration-300">
              <span className="text-3xl">🚀</span>
            </div>
            <h3 className="text-2xl font-serif font-semibold text-foreground mb-4 group-hover:text-luxury transition-colors duration-300">Fast Delivery</h3>
            <p className="text-muted-foreground leading-relaxed">
              Quick turnaround times without compromising on quality or precision.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
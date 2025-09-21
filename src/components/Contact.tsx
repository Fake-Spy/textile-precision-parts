import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";

const Contact = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    phone: "",
    productType: "",
    quantity: "",
    specifications: "",
    message: ""
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Quote Request Submitted",
      description: "Thank you for your inquiry. We'll get back to you within 24 hours with a detailed quote.",
    });
    setFormData({
      name: "",
      email: "",
      company: "",
      phone: "",
      productType: "",
      quantity: "",
      specifications: "",
      message: ""
    });
  };

  return (
    <section id="contact" className="py-28 bg-gradient-to-b from-muted/30 to-background">
      <div className="container mx-auto px-6">
        <div className="text-center mb-20 animate-fade-in">
          <h2 className="text-5xl md:text-6xl font-serif font-bold text-foreground mb-6">Request a Quote</h2>
          <p className="text-xl md:text-2xl text-muted-foreground max-w-4xl mx-auto leading-relaxed font-light">
            Get in touch with us for custom pulley solutions. Our team will respond within 24 hours 
            with detailed specifications and pricing.
          </p>
        </div>
        
        <div className="grid lg:grid-cols-2 gap-16">
          <div className="p-10 shadow-luxury bg-card/70 backdrop-blur-sm border-0 rounded-xl animate-slide-up">
            <h3 className="text-3xl font-serif font-semibold text-foreground mb-8">Quote Request Form</h3>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <Label htmlFor="name" className="text-base font-medium text-foreground mb-3">Full Name *</Label>
                  <Input
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                    className="h-12 rounded-lg border-border/50 focus:border-luxury focus:ring-luxury/20"
                  />
                </div>
                <div>
                  <Label htmlFor="email" className="text-base font-medium text-foreground mb-3">Email *</Label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                    className="h-12 rounded-lg border-border/50 focus:border-luxury focus:ring-luxury/20"
                  />
                </div>
              </div>
              
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <Label htmlFor="company" className="text-base font-medium text-foreground mb-3">Company Name *</Label>
                  <Input
                    id="company"
                    name="company"
                    value={formData.company}
                    onChange={handleInputChange}
                    required
                    className="h-12 rounded-lg border-border/50 focus:border-luxury focus:ring-luxury/20"
                  />
                </div>
                <div>
                  <Label htmlFor="phone" className="text-base font-medium text-foreground mb-3">Phone Number</Label>
                  <Input
                    id="phone"
                    name="phone"
                    type="tel"
                    value={formData.phone}
                    onChange={handleInputChange}
                    className="h-12 rounded-lg border-border/50 focus:border-luxury focus:ring-luxury/20"
                  />
                </div>
              </div>
              
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <Label htmlFor="productType" className="text-base font-medium text-foreground mb-3">Product Type *</Label>
                  <Input
                    id="productType"
                    name="productType"
                    placeholder="e.g., V-Belt Pulley"
                    value={formData.productType}
                    onChange={handleInputChange}
                    required
                    className="h-12 rounded-lg border-border/50 focus:border-luxury focus:ring-luxury/20"
                  />
                </div>
                <div>
                  <Label htmlFor="quantity" className="text-base font-medium text-foreground mb-3">Estimated Quantity</Label>
                  <Input
                    id="quantity"
                    name="quantity"
                    placeholder="e.g., 100 pieces"
                    value={formData.quantity}
                    onChange={handleInputChange}
                    className="h-12 rounded-lg border-border/50 focus:border-luxury focus:ring-luxury/20"
                  />
                </div>
              </div>
              
              <div>
                <Label htmlFor="specifications" className="text-base font-medium text-foreground mb-3">Technical Specifications</Label>
                <Textarea
                  id="specifications"
                  name="specifications"
                  placeholder="Diameter, bore size, material preferences, etc."
                  value={formData.specifications}
                  onChange={handleInputChange}
                  rows={4}
                  className="rounded-lg border-border/50 focus:border-luxury focus:ring-luxury/20"
                />
              </div>
              
              <div>
                <Label htmlFor="message" className="text-base font-medium text-foreground mb-3">Additional Message</Label>
                <Textarea
                  id="message"
                  name="message"
                  placeholder="Additional requirements or questions..."
                  value={formData.message}
                  onChange={handleInputChange}
                  rows={3}
                  className="rounded-lg border-border/50 focus:border-luxury focus:ring-luxury/20"
                />
              </div>
              
              <Button 
                type="submit" 
                variant="luxury" 
                size="lg" 
                className="w-full text-lg py-8 font-semibold"
              >
                Send Quote Request
              </Button>
            </form>
          </div>
          
          <div className="space-y-10 animate-slide-up" style={{ animationDelay: '300ms' }}>
            <div className="p-8 shadow-luxury bg-card/70 backdrop-blur-sm border-0 rounded-xl">
              <h3 className="text-2xl font-serif font-semibold text-foreground mb-6">Contact Information</h3>
              <div className="space-y-6">
                <div>
                  <h4 className="font-semibold text-foreground text-lg mb-2">Address</h4>
                  <p className="text-muted-foreground leading-relaxed">Sai Krupa Engineering Works<br />
                  Rd Number 6, Udhana GIDC,<br />
                  Udhna Udhyog Nagar, Udhana,<br />
                  Surat, Gujarat 394210</p>
                </div>
                <div>
                  <h4 className="font-semibold text-foreground text-lg mb-2">Phone</h4>
                  <p className="text-muted-foreground">9825918588</p>
                </div>
                <div>
                  <h4 className="font-semibold text-foreground text-lg mb-2">Email</h4>
                  <p className="text-muted-foreground">saikrupa.ew@gmail.com</p>
                </div>
                <div>
                  <h4 className="font-semibold text-foreground text-lg mb-2">Business Hours</h4>
                  <p className="text-muted-foreground leading-relaxed">Thursday - Tuesday: 9:00 AM - 7:00 PM<br />
                  Wednesday: Closed<br />
                  Note: Sunday working</p>
                </div>
              </div>
            </div>
            
            <div className="p-8 shadow-luxury bg-card/70 backdrop-blur-sm border-0 rounded-xl">
              <h3 className="text-2xl font-serif font-semibold text-foreground mb-6">Why Choose Us?</h3>
              <ul className="space-y-4">
                <li className="flex items-start group">
                  <span className="w-3 h-3 bg-gradient-luxury rounded-full mt-2 mr-4 flex-shrink-0 group-hover:animate-luxury-glow"></span>
                  <span className="text-muted-foreground group-hover:text-foreground transition-colors duration-300">25+ years of industry experience</span>
                </li>
                <li className="flex items-start group">
                  <span className="w-3 h-3 bg-gradient-luxury rounded-full mt-2 mr-4 flex-shrink-0 group-hover:animate-luxury-glow"></span>
                  <span className="text-muted-foreground group-hover:text-foreground transition-colors duration-300">ISO certified manufacturing processes</span>
                </li>
                <li className="flex items-start group">
                  <span className="w-3 h-3 bg-gradient-luxury rounded-full mt-2 mr-4 flex-shrink-0 group-hover:animate-luxury-glow"></span>
                  <span className="text-muted-foreground group-hover:text-foreground transition-colors duration-300">Custom solutions for unique requirements</span>
                </li>
                <li className="flex items-start group">
                  <span className="w-3 h-3 bg-gradient-luxury rounded-full mt-2 mr-4 flex-shrink-0 group-hover:animate-luxury-glow"></span>
                  <span className="text-muted-foreground group-hover:text-foreground transition-colors duration-300">Quick turnaround times</span>
                </li>
                <li className="flex items-start group">
                  <span className="w-3 h-3 bg-gradient-luxury rounded-full mt-2 mr-4 flex-shrink-0 group-hover:animate-luxury-glow"></span>
                  <span className="text-muted-foreground group-hover:text-foreground transition-colors duration-300">Competitive pricing</span>
                </li>
                <li className="flex items-start group">
                  <span className="w-3 h-3 bg-gradient-luxury rounded-full mt-2 mr-4 flex-shrink-0 group-hover:animate-luxury-glow"></span>
                  <span className="text-muted-foreground group-hover:text-foreground transition-colors duration-300">Excellent after-sales support</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
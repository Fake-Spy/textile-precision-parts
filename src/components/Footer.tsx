const Footer = () => {
  return (
    <footer className="bg-gradient-to-b from-primary to-premium text-primary-foreground py-16">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-10">
          <div>
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-12 h-12 bg-gradient-luxury rounded-lg flex items-center justify-center shadow-lg">
                <span className="text-luxury-foreground font-bold text-lg font-serif">SK</span>
              </div>
              <span className="text-2xl font-serif font-medium">Sai Krupa Engineering Works</span>
            </div>
            <p className="text-primary-foreground/80 leading-relaxed">
              Leading manufacturer of precision pulleys for textile machinery since 1999.
            </p>
          </div>
          
          <div>
            <h3 className="font-semibold mb-4">Products</h3>
            <ul className="space-y-2 text-industrial-foreground/80">
              <li>V-Belt Pulleys</li>
              <li>Timing Belt Pulleys</li>
              <li>Flat Belt Pulleys</li>
              <li>Custom Manufacturing</li>
            </ul>
          </div>
          
          <div>
            <h3 className="font-semibold mb-4">Services</h3>
            <ul className="space-y-2 text-industrial-foreground/80">
              <li>Custom Machining</li>
              <li>Engineering Consultation</li>
              <li>Quality Assurance</li>
              <li>Technical Support</li>
            </ul>
          </div>
          
          <div>
            <h3 className="font-semibold mb-4">Contact</h3>
            <div className="space-y-2 text-industrial-foreground/80">
              <p>9825918588</p>
              <p>saikrupa.ew@gmail.com</p>
              <p>Rd Number 6, Udhana GIDC<br />Udhna Udhyog Nagar, Udhana<br />Surat, Gujarat 394210</p>
            </div>
          </div>
        </div>
        
        <div className="border-t border-industrial-foreground/20 mt-8 pt-8 text-center text-industrial-foreground/60">
          <p>&copy; 2024 Sai Krupa Engineering Works. All rights reserved. | ISO 9001:2015 Certified</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
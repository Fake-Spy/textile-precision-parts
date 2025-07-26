const Footer = () => {
  return (
    <footer className="bg-industrial text-industrial-foreground py-12">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-8 h-8 bg-accent rounded flex items-center justify-center">
                <span className="text-accent-foreground font-bold text-sm">SK</span>
              </div>
              <span className="text-xl font-bold">Sai Krupa Engineering Works</span>
            </div>
            <p className="text-industrial-foreground/80">
              Leading manufacturer of precision pulleys for textile machinery. 
              Quality, reliability, and excellence in every pulley.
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
              <p>+1 (555) 123-4567</p>
              <p>quotes@saikrupaengineering.com</p>
              <p>Industrial Estate Block A<br />Manufacturing District</p>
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
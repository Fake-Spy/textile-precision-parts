import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";

const Header = () => {
  // const scrollToSection = (sectionId: string) => {
  //   const element = document.getElementById(sectionId);
  //   element?.scrollIntoView({ behavior: "smooth" });
  // };
  const navigate = useNavigate();

  return (
    <header className="fixed top-0 w-full bg-background/80 backdrop-blur-md border-b border-border/50 z-50 shadow-elegant">
      <div className="container mx-auto px-6 py-5 flex items-center justify-between">
        {/* --- Logo and Brand Name --- */}
        <div className="flex items-center space-x-3">
          <img
            src="/src/assets/skelogo2.png"
            alt="Sai Krupa Engineering Works"
            className="h-14 w-auto object-contain"
            style={{ borderRadius: "0.5rem", boxShadow: "0 4px 10px rgba(0,0,0,0.15)" }}
          />
          <span className="text-2xl font-serif font-medium text-foreground">
            Sai Krupa Engineering Works
          </span>
        </div>

        {/* --- Navigation --- */}
        <nav className="hidden md:flex items-center space-x-10">
          <button
          onClick={() => navigate("/")}

            // onClick={() => scrollToSection("home")}
            className="text-foreground hover:text-luxury transition-all duration-300 font-medium relative after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-luxury after:transition-all after:duration-300 hover:after:w-full"
          >
            Home
          </button>
          <button
          onClick={() => navigate("/products")}
            // onClick={() => scrollToSection("products")}
            className="text-foreground hover:text-luxury transition-all duration-300 font-medium relative after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-luxury after:transition-all after:duration-300 hover:after:w-full"
          >
            Products
          </button>
          <button
          onClick={() => navigate("/about")}
            // onClick={() => scrollToSection("about")}
            className="text-foreground hover:text-luxury transition-all duration-300 font-medium relative after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-luxury after:transition-all after:duration-300 hover:after:w-full"
          >
            About
          </button>
          <button
          onClick={() => navigate("/contact")}
            // onClick={() => scrollToSection("contact")}
            className="text-foreground hover:text-luxury transition-all duration-300 font-medium relative after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-luxury after:transition-all after:duration-300 hover:after:w-full"
          >
            Contact
          </button>
        </nav>

        {/* --- Get Quote Button --- */}
        <Button onClick={() => navigate("/contact")} variant="luxury" size="lg">

        {/* <Button onClick={() => scrollToSection("contact")} variant="luxury" size="lg"> */}
          Get Quote
        </Button>
      </div>
    </header>
  );
};

export default Header;

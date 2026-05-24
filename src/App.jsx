import Navbar from "./components/Navbar.jsx";
import Hero from "./components/Hero.jsx";
import Projects from "./components/Projects.jsx";
import Contact from "./components/Contact.jsx";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import TechStack from "./components/TechStack.jsx";
import Features from "./components/Features.jsx";
import { Toaster } from "sonner";
const App = () => {
  const [loaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  return (
    <>
    <div className={`app ${loaded ? "loaded" : ""}`}>
      <Navbar />

      <Hero />
      <TechStack />
      <div className="section-line"></div>
      <Projects />
      <div className="section-line"></div>
      <Features />
      <div className="section-line"></div>
      <Contact />

      <div className="section-line"></div>
      <motion.footer
        className="footer"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <p> &copy; 2026 Harsh Sharma. All rights reserved.</p>
      </motion.footer>
    </div>
     <Toaster richColors position="top-right" style={{ zIndex: 9999 }} />
     </>
  );
};

export default App;

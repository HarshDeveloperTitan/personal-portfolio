import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
};

const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const mobileMenu = {
  initial: { x: "100%" },
  animate: { x: 0 },
  exit: { x: "100%" },
  transition: { duration: 0.4, ease: "easeInOut" },
};

const Navbar = () => {
  const [open, setOpen] = useState(false);

  return (
    <motion.nav
      className="navbar"
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      <div className="logo">Harsh Sharma</div>

      {/* Desktop Nav */}
      <motion.ul
        className="nav-links desktop"
        variants={staggerContainer}
        initial="initial"
        animate="animate"
      >
        {["Home", "Projects", "Contact"].map((item) => (
          <motion.li
            key={item}
            variants={fadeInUp}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
          >
            <a href={`#${item.toLowerCase()}`}>{item}</a>
          </motion.li>
        ))}
      </motion.ul>

      {/* Hamburger */}
      <div className="menu-toggle" onClick={() => setOpen(!open)}>
        {open ? <X size={28} /> : <Menu size={28} />}
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {open && (
          <motion.ul
            className="nav-links mobile"
            variants={mobileMenu}
            initial="initial"
            animate="animate"
            exit="exit"
          >
            {["Home", "Projects", "Contact"].map((item) => (
              <li key={item} onClick={() => setOpen(false)}>
                <a href={`#${item.toLowerCase()}`}>{item}</a>
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};

export default Navbar;
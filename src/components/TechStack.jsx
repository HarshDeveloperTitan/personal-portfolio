import React from "react";
import { motion } from "framer-motion";
import "./TechStack.css"
const techStack = [
  { name: "React", icon: "fab fa-react" },
  { name: "JavaScript", icon: "fab fa-js" },
  { name: "Node.js", icon: "fab fa-node-js" },
  { name: "Express.js", icon: "fas fa-server" },
  { name: "MongoDB", icon: "fas fa-database" },
  { name: "HTML5", icon: "fab fa-html5" },
  { name: "CSS3", icon: "fab fa-css3-alt" },
  { name: "Git", icon: "fab fa-git-alt" },
  { name: "GitHub", icon: "fab fa-github" },
  { name: "PostgreSQL", icon: "fas fa-database" },
  { name: "Firebase", icon: "fas fa-fire" },
  { name: "Tailwind CSS", icon: "fas fa-paint-brush" },
  { name: "REST APIs", icon: "fas fa-plug" },
];

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.08,
    },
  },
};

const TechStack = () => {
  return (
    <section className="tech-stack" id="tech">
      <motion.div
        className="tech-container"
        variants={staggerContainer}
        initial="initial"
        whileInView="animate"
        viewport={{ once: true, amount: 0.2 }}
      >
        <motion.h2 variants={fadeInUp}>Tech Stack</motion.h2>

        <motion.p className="tech-subtitle" variants={fadeInUp}>
          Tools and technologies I use to build modern full stack applications.
        </motion.p>

        <motion.div className="tech-grid" variants={staggerContainer}>
          {techStack.map((tech) => (
            <motion.div
              key={tech.name}
              className="tech-pill"
              variants={fadeInUp}
              whileHover={{ scale: 1.05, y: -3 }}
              whileTap={{ scale: 0.98 }}
            >
              <i className={tech.icon}></i>
              <span>{tech.name}</span>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
};

export default TechStack;

import React from "react";
import { motion } from "framer-motion";
import memory from "../assets/memory.png";
import MERN from "../assets/MERN.png";
import Blog from "../assets/Blog.jpg"
const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6 },
};

const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.1,
    },
  },
};
const Projects = () => {
  return (
    <motion.section
      id="projects"
      className="projects"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
    >
      <motion.h2
        variants={fadeInUp}
        initial="initial"
        whileInView="animate"
        viewport={{ once: true }}
      >
        My Projects
      </motion.h2>
      <motion.div
        className="project-grid"
        variants={staggerContainer}
        initial="initial"
        whileInView="animate"
        viewport={{ once: true }}
      >
        <motion.div
          className="project-card"
          variants={fadeInUp}
          whileHover={{ y: -10, transition: { duration: 0.2 } }}
        >
          <motion.div
            className="project-image"
            style={{ backgroundImage: `url(${memory})` }}
            whileHover={{ scale: 1.05, transition: { duration: 0.2 } }}
          />
          <h3>Memory Card Game</h3>
          <p>
            A modern fun and enjoyable game developed with latest React.js
            features dolled up with the help of CSS
          </p>
          <div className="project-tech">
            <span>React.js</span>
            <span>Vite</span>
            <span>CSS</span>
          </div>
        </motion.div>

        <motion.div
          className="project-card"
          variants={fadeInUp}
          whileHover={{ y: -10, transition: { duration: 0.2 } }}
        >
          <motion.div
            className="project-image"
            style={{ backgroundImage: `url(${MERN})` }}
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.2 }}
          />
          <h3>MERN Ecommerce</h3>
          <p>
            Currently developing a full stack ecommerce website with
            authentication and authorization
          </p>
          <div className="project-tech">
            <span>React</span>
            <span>Node.js</span>
            <span>MongoDB</span>
          </div>
        </motion.div>

        <motion.div
          className="project-card"
          variants={fadeInUp}
          whileHover={{ y: -10, transition: { duration: 0.2 } }}
        >
          <motion.div
            className="project-image"
             style={{ backgroundImage: `url(${Blog})` }}
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.2 }}
          />
          <h3>Blog App</h3>
          <p>
            AI powered Blog Application with image upload and updation features.
            Robust Authentication and Authorization
          </p>
          <div className="project-tech">
            <span>React</span>
            <span>Nodejs</span>
            <span>MongoDB</span>
          </div>
        </motion.div>
      </motion.div>
    </motion.section>
  );
};

export default Projects;

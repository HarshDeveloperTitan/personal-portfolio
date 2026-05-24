// import React from "react";
// import { motion } from "framer-motion";
// import { useState } from "react";
// const fadeInUp = {
//   initial: { opacity: 0, y: 20 },
//   animate: { opacity: 1, y: 0 },
//   transition: { duration: 0.6 },
// };

// const staggerContainer = {
//   animate: {
//     transition: {
//       staggerChildren: 0.1,
//     },
//   },
// };

// const Contact = () => {
//   return (
//     <motion.section
//   id="contact"
//   className="contact"
//   initial={{ opacity: 0 }}
//   whileInView={{ opacity: 1 }}
//   viewport={{ once: true }}
//   transition={{ duration: 0.6 }}
// >
//   <motion.h2
//     variants={fadeInUp}
//     initial="initial"
//     animate="animate"
//   >
//     Get in Touch
//   </motion.h2>

//   <motion.div
//     className="contact-cards"
//     variants={staggerContainer}
//     initial="initial"
//     animate="animate"
//   >
//     {/* Email Card */}
//     <motion.a
//       href=""
//       className="contact-card"
//       variants={fadeInUp}
//       whileHover={{ scale: 1.05 }}
//       whileTap={{ scale: 0.97 }}
//     >
//       <h3>Email</h3>
//       <p>harsh33developer@gmail.com</p>
//     </motion.a>

//     {/* LinkedIn Card */}
//     <motion.a
//       href="https://www.linkedin.com/in/harsh-sharmadeveloper"
//       target="_blank"
//       rel="noreferrer"
//       className="contact-card"
//       variants={fadeInUp}
//       whileHover={{ scale: 1.05 }}
//       whileTap={{ scale: 0.97 }}
//     >
//       <h3>LinkedIn</h3>
//       <p>www.linkedin.com/in/harsh-sharmadeveloper</p>
//     </motion.a>
//   </motion.div>
// </motion.section>

//   );
// };

// export default Contact;

import { motion } from "framer-motion";
import { toast } from "sonner";
import { Mail, User } from "lucide-react";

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

const EMAIL = "harsh33developer@gmail.com";

const Contact = () => {
  const handleEmailClick = (e) => {
    e.preventDefault();
    navigator.clipboard.writeText(EMAIL).then(() => {
      toast.success("Email copied to clipboard!");
    });
  };

  return (
    <motion.section
      id="contact"
      className="contact"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
    >
      <motion.h2 variants={fadeInUp} initial="initial" animate="animate">
        Get in Touch
      </motion.h2>

      <motion.div
        className="contact-cards"
        variants={staggerContainer}
        initial="initial"
        animate="animate"
      >
        {/* Email Card */}
        <motion.a
          href="#"
          onClick={handleEmailClick}
          className="contact-card"
          variants={fadeInUp}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.97 }}
          style={{ position: "relative", cursor: "pointer" }}
        >
          <Mail size={28} color="var(--accent-color)" />
          <h3>Email</h3>
        </motion.a>

        {/* LinkedIn Card */}
        <motion.a
          href="https://www.linkedin.com/in/harsh-sharmadeveloper"
          target="_blank"
          rel="noreferrer"
          className="contact-card"
          variants={fadeInUp}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.97 }}
        >
          <User size={28} color="var(--accent-color)" />
          <h3>LinkedIn</h3>
        </motion.a>
      </motion.div>
    </motion.section>
  );
};

export default Contact;

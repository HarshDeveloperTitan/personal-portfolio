import { Code2, Database, Rocket, ShieldCheck } from "lucide-react";

const features = [
  {
    id: 1,
    icon: <Code2 size={28} />,
    title: "Modern Full-Stack Solutions",
    description:
      "I build scalable and high-performance web applications using the MERN stack — delivering seamless frontend and powerful backend systems."
  },
  {
    id: 2,
    icon: <Database size={28} />,
    title: "Robust Backend Architecture",
    description:
      "From REST APIs to database design, I create secure, optimized, and well-structured server-side solutions with Node.js, Express, and MongoDB."
  },
  {
    id: 3,
    icon: <Rocket size={28} />,
    title: "Performance & Scalability",
    description:
      "I focus on clean architecture, fast loading speeds, and scalable systems that grow with your business."
  },
  {
    id: 4,
    icon: <ShieldCheck size={28} />,
    title: "Secure & Reliable Applications",
    description:
      "Authentication, authorization, data protection, and best coding practices ensure your application is secure and production-ready."
  }
];

const Features = () => {
  return (
    <section className="features">
      <p className="features-badge">WHY CHOOSE ME</p>
      <h2>Delivering High-End MERN Solutions</h2>

      <div className="features-grid">
        {features.map((feature) => (
          <div key={feature.id} className="feature-card">
            <div className="feature-icon">{feature.icon}</div>
            <h3>{feature.title}</h3>
            <p>{feature.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Features;
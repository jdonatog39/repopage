import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { GraduationCap } from "lucide-react";

const education = [
  {
    degree: "Bachelor's Degree in Computer Science",
    institution: "University Name",
    period: "2018 – 2022",
    details: "Focus on software engineering, computer graphics, and interactive systems.",
  },
  {
    degree: "Certification / Specialization",
    institution: "Platform / Institution",
    period: "2022 – 2023",
    details: "Specialized training in XR development, game design, or related field.",
  },
];

const EducationSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="education" className="py-24 px-6 relative">
      <div className="max-w-4xl mx-auto" ref={ref}>
        <motion.h2
          className="section-heading text-center mb-4 text-foreground"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <span className="text-primary text-glow-cyan">Education</span>
        </motion.h2>
        <motion.div
          className="w-20 h-0.5 bg-primary mx-auto mb-16"
          initial={{ scaleX: 0 }}
          animate={isInView ? { scaleX: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.3 }}
        />

        <div className="grid md:grid-cols-2 gap-6">
          {education.map((edu, i) => (
            <motion.div
              key={i}
              className="card-holographic rounded-sm p-8 hover:border-glow-cyan transition-all duration-500"
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.3 + i * 0.15 }}
            >
              <GraduationCap className="w-8 h-8 text-primary mb-4" />
              <p className="font-mono text-xs text-primary tracking-widest mb-2">{edu.period}</p>
              <h3 className="font-display text-base tracking-wider text-foreground mb-1">{edu.degree}</h3>
              <p className="text-muted-foreground text-sm font-body mb-3">{edu.institution}</p>
              <p className="text-muted-foreground text-sm font-body">{edu.details}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default EducationSection;

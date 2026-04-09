import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const experiences = [
  {
    role: "XR Developer",
    company: "Company / Project Name",
    period: "2023 – Present",
    tech: ["Unity", "C#", "XR Toolkit"],
    achievements: [
      "Developed immersive VR training simulations",
      "Implemented spatial interaction systems",
      "Optimized rendering for standalone VR headsets",
    ],
  },
  {
    role: "Game Developer",
    company: "Company / Project Name",
    period: "2021 – 2023",
    tech: ["Unreal Engine", "C++", "Blueprints"],
    achievements: [
      "Designed and implemented wave-based game mechanics",
      "Created AI behavior trees for enemy systems",
      "Built physics-driven interaction systems",
    ],
  },
  {
    role: "Digital Twin Developer",
    company: "Company / Project Name",
    period: "2020 – 2021",
    tech: ["Unity", "Python", "IoT"],
    achievements: [
      "Built real-time data visualization dashboards",
      "Integrated IoT sensor data with 3D models",
      "Developed system monitoring prototypes",
    ],
  },
];

const ExperienceSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="experience" className="py-24 px-6 relative bg-muted/30">
      <div className="max-w-4xl mx-auto" ref={ref}>
        <motion.h2
          className="section-heading text-center mb-4 text-foreground"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          Work <span className="text-primary text-glow-cyan">Experience</span>
        </motion.h2>
        <motion.div
          className="w-20 h-0.5 bg-primary mx-auto mb-16"
          initial={{ scaleX: 0 }}
          animate={isInView ? { scaleX: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.3 }}
        />

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-border md:-translate-x-px" />

          {experiences.map((exp, i) => (
            <motion.div
              key={i}
              className={`relative mb-12 md:w-1/2 ${i % 2 === 0 ? "md:pr-12 md:ml-0" : "md:pl-12 md:ml-auto"} pl-12 md:pl-0`}
              initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.3 + i * 0.15 }}
            >
              {/* Dot */}
              <div className={`absolute top-2 w-3 h-3 rounded-full bg-primary border-glow-cyan left-[10px] md:left-auto ${i % 2 === 0 ? "md:right-[-6px]" : "md:left-[-6px]"}`} />

              <div className="card-holographic rounded-sm p-6">
                <p className="font-mono text-xs text-primary tracking-widest mb-1">{exp.period}</p>
                <h3 className="font-display text-lg tracking-wider text-foreground">{exp.role}</h3>
                <p className="text-muted-foreground text-sm font-body mb-3">{exp.company}</p>

                <div className="flex flex-wrap gap-1.5 mb-4">
                  {exp.tech.map((t) => (
                    <span key={t} className="px-2 py-0.5 text-xs font-mono border border-border rounded-sm text-primary">
                      {t}
                    </span>
                  ))}
                </div>

                <ul className="space-y-1">
                  {exp.achievements.map((a, j) => (
                    <li key={j} className="flex items-start gap-2 text-sm text-muted-foreground font-body">
                      <span className="w-1 h-1 rounded-full bg-primary mt-2 shrink-0" />
                      {a}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;

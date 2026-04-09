import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const skillCategories = [
  {
    title: "XR & VR Development",
    skills: ["Unity", "Unreal Engine", "XR Interaction Toolkit", "VR Mechanics", "Spatial Interaction"],
  },
  {
    title: "Game Development",
    skills: ["AI Enemies", "Wave-Based Systems", "Physics Interactions", "Game Mechanics", "Level Design"],
  },
  {
    title: "Digital Twins",
    skills: ["Simulation Environments", "Real-Time Visualization", "System Modeling", "Data Synchronization"],
  },
  {
    title: "Programming",
    skills: ["C#", "C++", "Python", "JavaScript", "HLSL / Shaders"],
  },
  {
    title: "Tools",
    skills: ["Blender", "Git", "Visual Studio", "XR SDKs", "Plastic SCM"],
  },
];

const SkillsSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="skills" className="py-24 px-6 relative bg-muted/30">
      <div className="max-w-5xl mx-auto" ref={ref}>
        <motion.h2
          className="section-heading text-center mb-4 text-foreground"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          Tech <span className="text-primary text-glow-cyan">Stack</span>
        </motion.h2>
        <motion.div
          className="w-20 h-0.5 bg-primary mx-auto mb-16"
          initial={{ scaleX: 0 }}
          animate={isInView ? { scaleX: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.3 }}
        />

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skillCategories.map((cat, i) => (
            <motion.div
              key={cat.title}
              className="card-holographic rounded-sm p-6"
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.2 + i * 0.1 }}
            >
              <h3 className="font-display text-sm tracking-[0.2em] uppercase text-primary mb-5">
                {cat.title}
              </h3>
              <div className="flex flex-wrap gap-2">
                {cat.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-3 py-1.5 text-sm font-mono border border-border rounded-sm text-muted-foreground hover:text-primary hover:border-primary transition-colors duration-300"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;

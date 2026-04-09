import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Headset, Gamepad2, Box } from "lucide-react";

const highlights = [
  { icon: Headset, label: "XR/VR Development", desc: "Crafting immersive experiences with cutting-edge spatial computing technologies." },
  { icon: Gamepad2, label: "Game Development", desc: "Building interactive games with AI-driven mechanics and physics systems." },
  { icon: Box, label: "Digital Twins", desc: "Creating real-time virtual representations of physical systems." },
];

const AboutSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="py-24 px-6 relative">
      <div className="max-w-5xl mx-auto" ref={ref}>
        <motion.h2
          className="section-heading text-center mb-4 text-foreground"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          About <span className="text-primary text-glow-cyan">Me</span>
        </motion.h2>
        <motion.div
          className="w-20 h-0.5 bg-primary mx-auto mb-12"
          initial={{ scaleX: 0 }}
          animate={isInView ? { scaleX: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.3 }}
        />

        <motion.p
          className="text-center text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto mb-16 leading-relaxed font-body"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          I am a developer specialized in immersive technologies, focused on building 
          interactive experiences that bridge the gap between the physical and virtual worlds. 
          With expertise in VR/XR development, game design, and Digital Twin systems, I create 
          solutions that push the boundaries of real-time simulation and spatial interaction. 
          My passion lies in leveraging emerging technologies to deliver engaging, high-performance 
          applications across extended reality platforms.
        </motion.p>

        <div className="grid md:grid-cols-3 gap-6">
          {highlights.map((item, i) => (
            <motion.div
              key={item.label}
              className="card-holographic rounded-sm p-8 text-center group hover:border-glow-cyan transition-all duration-500"
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.4 + i * 0.15 }}
            >
              <item.icon className="w-10 h-10 text-primary mx-auto mb-4 group-hover:animate-pulse-glow" />
              <h3 className="font-display text-lg tracking-wider text-foreground mb-2">{item.label}</h3>
              <p className="text-muted-foreground text-sm font-body">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AboutSection;

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { ExternalLink, GitBranch, Play } from "lucide-react";

const projects = [
  {
    title: "Wave-Based VR Game",
    description: "A VR game featuring dynamic enemy waves with intelligent behavior systems, immersive combat mechanics, and real-time physics interactions.",
    features: ["Enemy Spawn System", "AI-Driven Enemies", "VR Interactions", "Combat Mechanics"],
    tags: ["Unity", "C#", "XR Toolkit", "VR"],
    color: "cyan" as const,
  },
  {
    title: "XR Simulation Environment",
    description: "An interactive XR simulation built for training and visualization, featuring navigable virtual environments and dynamic event systems.",
    features: ["Real-Time Interaction", "Navigable Environments", "Dynamic Event System", "Multi-User Support"],
    tags: ["Unreal Engine", "C++", "XR SDK"],
    color: "purple" as const,
  },
  {
    title: "Digital Twin Prototype",
    description: "A virtual representation of a physical system with real-time data synchronization, 3D visualization, and monitoring capabilities.",
    features: ["Data Synchronization", "3D Visualization", "Real-Time Monitoring", "System Modeling"],
    tags: ["Unity", "Python", "IoT", "Digital Twin"],
    color: "cyan" as const,
  },
];

const colorMap = {
  cyan: { border: "hover:border-glow-cyan", text: "text-primary", bg: "bg-primary" },
  purple: { border: "hover:border-glow-purple", text: "text-secondary", bg: "bg-secondary" },
};

const ProjectsSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="projects" className="py-24 px-6 relative">
      <div className="max-w-6xl mx-auto" ref={ref}>
        <motion.h2
          className="section-heading text-center mb-4 text-foreground"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          Featured <span className="text-primary text-glow-cyan">Projects</span>
        </motion.h2>
        <motion.div
          className="w-20 h-0.5 bg-primary mx-auto mb-16"
          initial={{ scaleX: 0 }}
          animate={isInView ? { scaleX: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.3 }}
        />

        <div className="space-y-12">
          {projects.map((project, i) => {
            const colors = colorMap[project.color];
            return (
              <motion.div
                key={project.title}
                className={`card-holographic rounded-sm overflow-hidden ${colors.border} transition-all duration-500`}
                initial={{ opacity: 0, y: 40 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.2 + i * 0.15 }}
              >
                <div className="grid md:grid-cols-2 gap-0">
                  {/* Media placeholder */}
                  <div className="relative aspect-video md:aspect-auto bg-muted/50 flex items-center justify-center group cursor-pointer">
                    <div className="text-center">
                      <Play className={`w-12 h-12 ${colors.text} mx-auto mb-2 opacity-40 group-hover:opacity-100 transition-opacity`} />
                      <p className="text-muted-foreground text-xs font-mono tracking-widest uppercase">Demo Video</p>
                    </div>
                    <div className="absolute inset-0 bg-grid-3d opacity-30" />
                  </div>

                  {/* Content */}
                  <div className="p-8 flex flex-col justify-center">
                    <h3 className="font-display text-xl md:text-2xl tracking-wider text-foreground mb-3">
                      {project.title}
                    </h3>
                    <p className="text-muted-foreground font-body mb-5 leading-relaxed text-sm">
                      {project.description}
                    </p>

                    <div className="mb-5 space-y-1.5">
                      {project.features.map((f) => (
                        <div key={f} className="flex items-center gap-2 text-sm font-mono text-muted-foreground">
                          <span className={`w-1.5 h-1.5 rounded-full ${colors.bg}`} />
                          {f}
                        </div>
                      ))}
                    </div>

                    <div className="flex flex-wrap gap-2 mb-6">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className={`px-2 py-1 text-xs font-mono border border-border rounded-sm ${colors.text}`}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <div className="flex gap-4">
                      <a href="#" className={`flex items-center gap-2 text-sm font-mono ${colors.text} hover:underline`}>
                        <GitBranch className="w-4 h-4" /> Source Code
                      </a>
                      <a href="#" className={`flex items-center gap-2 text-sm font-mono ${colors.text} hover:underline`}>
                        <ExternalLink className="w-4 h-4" /> Live Demo
                      </a>
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;

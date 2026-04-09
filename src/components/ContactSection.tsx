import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Link, GitBranch, Mail, Download } from "lucide-react";

const links = [
  {
    icon: Link,
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/julian-andres-donato-gutiérrez-159b25338/",
    external: true,
  },
  {
    icon: GitBranch,
    label: "GitHub",
    href: "https://github.com/jdonatog39",
    external: true,
  },
  {
    icon: Mail,
    label: "j.donatog39@gmail.com",
    href: "mailto:j.donatog39@gmail.com",
    external: false,
  },
];

const ContactSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="contact" className="py-24 px-6 relative bg-muted/30">
      <div className="max-w-3xl mx-auto text-center" ref={ref}>
        <motion.h2
          className="section-heading mb-4 text-foreground"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          Get In <span className="text-primary text-glow-cyan">Touch</span>
        </motion.h2>
        <motion.div
          className="w-20 h-0.5 bg-primary mx-auto mb-8"
          initial={{ scaleX: 0 }}
          animate={isInView ? { scaleX: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.3 }}
        />

        <motion.p
          className="text-muted-foreground font-body text-lg mb-12"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          ¿Te gustaría colaborar o tienes un proyecto en mente? Conectemos y construyamos algo inmersivo juntos.
        </motion.p>

        <motion.div
          className="flex justify-center gap-6 mb-10 flex-wrap"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
        >
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target={link.external ? "_blank" : undefined}
              rel={link.external ? "noopener noreferrer" : undefined}
              className="flex items-center gap-2 px-5 py-3 card-holographic rounded-sm text-muted-foreground hover:text-primary hover:border-glow-cyan transition-all duration-300 font-mono text-sm"
            >
              <link.icon className="w-4 h-4" />
              {link.label}
            </a>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.65 }}
        >
          <a
            href="#"
            className="inline-flex items-center gap-2 px-8 py-3 font-display text-sm tracking-widest uppercase bg-primary text-primary-foreground rounded-sm border-glow-cyan transition-all duration-300 hover:scale-105"
          >
            <Download className="w-4 h-4" />
            Download CV
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default ContactSection;

import { motion } from "framer-motion";
import heroImage from "@/assets/kaique-action-1.jpg";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src={heroImage}
          alt="Tenista em ação"
          className="w-full h-full object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/60 via-background/80 to-background" />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <p className="text-primary font-heading text-lg md:text-xl tracking-[0.3em] uppercase mb-4">
            Tênis · 1ª Classe
          </p>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="font-heading text-5xl md:text-7xl lg:text-8xl font-bold uppercase leading-none mb-6 text-glow"
        >
          Kaíque Siqueira
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-muted-foreground text-base md:text-lg max-w-2xl mx-auto mb-10"
        >
          Atleta de alto rendimento · Paulo Afonso, BA · Federação Alagoana de Tênis
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="flex flex-wrap justify-center gap-6 md:gap-10"
        >
          <StatBadge
            label="WTN"
            value="27.3"
            href="https://worldtennisnumber.com/eng/player-profile?id=6506dc809849ba1d15a18ece"
          />
          <StatBadge label="UTR Singles" value="7.22" />
          <StatBadge label="Ranking 1ª Classe" value="6º" />
          <StatBadge label="Títulos" value="5+" />
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <div className="w-5 h-8 rounded-full border-2 border-primary/40 flex justify-center pt-1.5">
          <div className="w-1 h-2 rounded-full bg-primary" />
        </div>
      </motion.div>
    </section>
  );
};

const StatBadge = ({ label, value, href }: { label: string; value: string; href?: string }) => {
  const content = (
    <div className="text-center group cursor-default">
      <p className={`text-2xl md:text-3xl font-heading font-bold text-primary ${href ? "group-hover:text-primary/80 transition-colors underline decoration-primary/30 underline-offset-4" : ""}`}>
        {value}
      </p>
      <p className="text-xs md:text-sm text-muted-foreground uppercase tracking-wider">{label}</p>
    </div>
  );

  if (href) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className="cursor-pointer">
        {content}
      </a>
    );
  }

  return content;
};

export default HeroSection;

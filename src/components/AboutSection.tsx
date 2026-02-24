import { motion } from "framer-motion";
import { Trophy, MapPin, User, Star, Award } from "lucide-react";
import kaiquePortrait from "@/assets/kaique-portrait.jpg";
import kaiqueAction from "@/assets/kaique-action-2.jpg";

const AboutSection = () => {
  return (
    <section id="sobre" className="py-20 md:py-28 px-6">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="font-heading text-3xl md:text-5xl font-bold uppercase mb-2">
            Sobre o <span className="text-primary">Atleta</span>
          </h2>
          <div className="w-16 h-1 bg-primary mb-8" />
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <p className="text-muted-foreground text-base md:text-lg leading-relaxed mb-6">
              Atleta federado pela Federação Alagoana de Tênis, com trajetória consolidada no circuito
              estadual e regional. Possui histórico de evolução progressiva desde a 3ª Classe até a
              1ª Classe, com títulos, finais, participações em torneios master e presença constante
              em rankings oficiais.
            </p>

            {/* Bolsa Atleta Badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="bg-gradient-to-r from-primary/15 to-primary/5 rounded-lg p-4 border border-primary/30 mb-6 flex items-center gap-3"
            >
              <Award className="w-8 h-8 text-primary flex-shrink-0" />
              <div>
                <p className="font-heading text-sm font-bold uppercase text-primary tracking-wider">
                  Bolsa Atleta 2026
                </p>
                <p className="text-foreground text-sm">
                  Contemplado pelo programa Bolsa Atleta da Prefeitura de Paulo Afonso – BA
                </p>
              </div>
            </motion.div>
          </motion.div>

          {/* Photo Grid */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="grid grid-cols-2 gap-3"
          >
            <div className="rounded-lg overflow-hidden border border-border row-span-2">
              <img
                src={kaiquePortrait}
                alt="Kaíque Siqueira no PA Open 2024"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="rounded-lg overflow-hidden border border-border">
              <img
                src={kaiqueAction}
                alt="Kaíque Siqueira em ação - backhand"
                className="w-full h-full object-cover"
              />
            </div>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { icon: User, label: "Treinador", value: "Victor L. de Freitas" },
            { icon: MapPin, label: "Clube", value: "Clube Paulo Afonso" },
            { icon: Star, label: "Categoria", value: "1ª Classe" },
            { icon: Trophy, label: "Federação", value: "FAT - Alagoas" },
          ].map((item, i) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 * i }}
              className="bg-gradient-card rounded-lg p-5 border border-border hover:border-primary/30 transition-colors"
            >
              <item.icon className="w-5 h-5 text-primary mb-3" />
              <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">{item.label}</p>
              <p className="text-foreground font-medium text-sm">{item.value}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AboutSection;

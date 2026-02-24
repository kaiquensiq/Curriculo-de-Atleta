import { motion } from "framer-motion";
import { Dumbbell, Clock, Brain, CalendarDays } from "lucide-react";

const periods = [
  { quarter: "Jan–Mar", phase: "Base", desc: "Condicionamento geral e ajustes técnicos", intensity: "Moderada" },
  { quarter: "Abr–Jun", phase: "Desenvolvimento", desc: "Aumento de intensidade e competições", intensity: "Alta" },
  { quarter: "Jul–Set", phase: "Pico Competitivo", desc: "Desempenho máximo em torneios principais", intensity: "Máxima" },
  { quarter: "Out–Dez", phase: "Manutenção", desc: "Correções individuais e recuperação", intensity: "Moderada" },
];

const trainingWeek = [
  { icon: Dumbbell, label: "Técnico", freq: "6x/semana", duration: "1h30" },
  { icon: Clock, label: "Físico", freq: "5x/semana", duration: "1h" },
  { icon: Brain, label: "Tático", freq: "3x/semana", duration: "1h" },
];

const TrainingSection = () => {
  return (
    <section id="treino" className="py-20 md:py-28 px-6">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="font-heading text-3xl md:text-5xl font-bold uppercase mb-2">
            Plano de <span className="text-primary">Treinamento</span>
          </h2>
          <div className="w-16 h-1 bg-primary mb-12" />
        </motion.div>

        {/* Weekly structure */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-16">
          {trainingWeek.map((item, i) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="bg-gradient-card rounded-lg p-6 border border-border hover:border-primary/30 transition-colors text-center"
            >
              <item.icon className="w-8 h-8 text-primary mx-auto mb-4" />
              <h3 className="font-heading text-xl font-bold uppercase mb-2">{item.label}</h3>
              <p className="text-primary font-heading text-lg">{item.freq}</p>
              <p className="text-muted-foreground text-sm">{item.duration} por sessão</p>
            </motion.div>
          ))}
        </div>

        {/* Periodization */}
        <h3 className="font-heading text-xl md:text-2xl font-bold uppercase mb-6 flex items-center gap-2">
          <CalendarDays className="w-5 h-5 text-primary" />
          Periodização 2026
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {periods.map((p, i) => (
            <motion.div
              key={p.quarter}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="bg-gradient-card rounded-lg p-5 border border-border"
            >
              <p className="text-primary font-heading text-sm tracking-wider uppercase">{p.quarter}</p>
              <h4 className="font-heading text-lg font-bold mt-1 mb-2">{p.phase}</h4>
              <p className="text-muted-foreground text-sm leading-relaxed">{p.desc}</p>
              <div className="mt-3 pt-3 border-t border-border">
                <p className="text-xs text-muted-foreground">
                  Intensidade: <span className="text-foreground">{p.intensity}</span>
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TrainingSection;

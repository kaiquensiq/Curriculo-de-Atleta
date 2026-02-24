import { motion } from "framer-motion";
import { CalendarDays, MapPin } from "lucide-react";

const competitions = [
  { name: "3ª Etapa JTC", date: "06/03 – 15/03" },
  { name: "4ª Etapa BSM", date: "30/03 – 03/04" },
  { name: "5ª Etapa AABB", date: "09/04 – 19/04" },
  { name: "6ª Etapa QUADRI", date: "18/06 – 28/06" },
  { name: "7ª Etapa MILAGRES", date: "27/08 – 30/08" },
  { name: "8ª Etapa BSM 2", date: "02/09 – 04/09" },
  { name: "9ª Etapa FACIT OPEN", date: "17/09 – 27/09" },
  { name: "10ª Etapa LATENNIS", date: "21/10 – 01/11" },
  { name: "11ª Etapa RITZ", date: "19/11 – 29/11" },
  { name: "Torneio Master FAT", date: "A confirmar" },
];

const CompetitionsSection = () => {
  return (
    <section id="competicoes" className="py-20 md:py-28 px-6 bg-gradient-dark">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="font-heading text-3xl md:text-5xl font-bold uppercase mb-2">
            Competições <span className="text-primary">2026</span>
          </h2>
          <div className="w-16 h-1 bg-primary mb-4" />
          <p className="text-muted-foreground mb-12">
            Circuito Alagoano de Tênis · Previsão mínima: 9 a 12 competições oficiais
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {competitions.map((comp, i) => (
            <motion.div
              key={comp.name}
              initial={{ opacity: 0, x: i % 2 === 0 ? -15 : 15 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
              className="flex items-center gap-4 bg-gradient-card rounded-lg px-5 py-4 border border-border hover:border-primary/30 transition-colors group"
            >
              <CalendarDays className="w-4 h-4 text-primary flex-shrink-0 group-hover:scale-110 transition-transform" />
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium truncate">{comp.name}</p>
                <p className="text-xs text-muted-foreground">{comp.date}</p>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="mt-8 flex items-center gap-2 text-sm text-muted-foreground"
        >
          <MapPin className="w-4 h-4" />
          <span>+ Torneios Regionais (BA, PE, SE, AL) e Opens Municipais</span>
        </motion.div>
      </div>
    </section>
  );
};

export default CompetitionsSection;

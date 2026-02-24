import { motion } from "framer-motion";
import { Trophy, Medal, Target, Award } from "lucide-react";

type Result = {
  text: string;
  highlight?: boolean;
};

type YearData = {
  year: string;
  ranking?: string;
  results: Result[];
};

const years: YearData[] = [
  {
    year: "2025",
    ranking: "Temporada ativa – 1ª Classe",
    results: [
      { text: "Campeão – 2ª Classe – Petrolândia Open", highlight: true },
      { text: "Quartofinalista – Soma 2 (1ª Classe) – Torneio Adair 5.0 (Duplas)" },
      { text: "Quartofinalista – 1ª Classe – Arapiraca Open" },
      { text: "Participação – 1ª Classe – Garanhuns Open" },
      { text: "Semifinalista – 1ª Classe – Paulo Afonso Open" },
    ],
  },
  {
    year: "2024",
    ranking: "6º colocado no Ranking da 1ª Classe da Federação Alagoana de Tênis",
    results: [
      { text: "Vice-campeão – 2ª Classe – Petrolândia Open", highlight: true },
      { text: "Participação – 2ª Classe – Tapera Open" },
      { text: "Participação – 1ª Classe – Garanhuns Open" },
      { text: "Semifinalista – 1ª Classe – Paulo Afonso Open" },
      { text: "Quartofinalista – 1ª Classe – Circuito Grand Slam Biotenis (1ª Etapa)" },
      { text: "Quartofinalista – 1ª Classe – Circuito Alagoano (Etapa Match Point)" },
      { text: "3º colocado – Soma 2 (1ª Classe) – Torneio Aberto de Duplas Biotenis (Duplas)" },
      { text: "Quartofinalista – 1ª Classe – Grand Slam Biotenis Etapa França" },
      { text: "Quartofinalista – 1ª Classe – Grand Slam Biotenis Etapa USA" },
      { text: "Classificado para o Torneio Master" },
    ],
  },
  {
    year: "2023",
    ranking: "8º colocado no Ranking da 1ª Classe da Federação Alagoana de Tênis",
    results: [
      { text: "Participação – 1ª Classe – Facit Open (Circuito Alagoano)" },
      { text: "Participação – 2ª Classe – Garanhuns Open" },
      { text: "Participação – 2ª Classe – Petrolândia Open" },
      { text: "Participação – 2ª Classe – Bola Open (Monteirópolis)" },
      { text: "Semifinalista – 2ª Classe – Piranhas Open" },
      { text: "Campeão – 2ª Classe – Paulo Afonso Open", highlight: true },
      { text: "Campeão – 2ª Classe – Tapera Open", highlight: true },
    ],
  },
  {
    year: "2022",
    ranking: "1º colocado no Ranking da 3ª Classe da Federação Alagoana de Tênis",
    results: [
      { text: "Campeão – 3ª Classe – Circuito Alagoano (1ª Etapa Biotenis Australia 2022)", highlight: true },
      { text: "Vice-campeão – 3ª Classe – Etapa 100 Anos Jaraguá Tênis Clube (2ª Etapa)", highlight: true },
      { text: "Semifinalista – 3ª Classe – Match Point Open (3ª Etapa)" },
      { text: "Quartofinalista – 3ª Classe – 15Zero Open (4ª Etapa)" },
      { text: "Semifinalista – 3ª Classe – Facit Open (5ª Etapa)" },
      { text: "Participação – 3ª Classe – Piranhas Open" },
      { text: "Participação – 3ª Classe – Garanhuns Open" },
      { text: "Participação – 3ª Classe – Petrolândia Open" },
      { text: "Campeão – 3ª Classe – Bola Open (Monteirópolis)", highlight: true },
      { text: "Participação – 3ª Classe – Tapera Open" },
      { text: "Classificado para o Torneio Master" },
    ],
  },
  {
    year: "2021",
    ranking: "16º colocado no Ranking da 3ª Classe da Federação Alagoana de Tênis",
    results: [
      { text: "Participação na 3ª Classe – Circuito Alagoano de Tênis (Etapa Biotenis)" },
      { text: "Participação na 3ª Classe – Match Point Open de Tênis (3ª Etapa do Circuito Alagoano)" },
      { text: "Participação na 3ª Classe – Tapera Open de Tênis" },
    ],
  },
];

const getIcon = (text: string) => {
  if (text.startsWith("Campeão")) return Trophy;
  if (text.startsWith("Vice")) return Medal;
  if (text.startsWith("Classificado")) return Award;
  return Target;
};

const CareerTimeline = () => {
  return (
    <section id="carreira" className="py-20 md:py-28 px-6 bg-gradient-dark">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="font-heading text-3xl md:text-5xl font-bold uppercase mb-2">
            Trajetória <span className="text-primary">Esportiva</span>
          </h2>
          <div className="w-16 h-1 bg-primary mb-12" />
        </motion.div>

        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-4 md:left-8 top-0 bottom-0 w-px bg-border" />

          <div className="space-y-12">
            {years.map((yearData, yi) => (
              <motion.div
                key={yearData.year}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: yi * 0.1 }}
                className="relative pl-12 md:pl-20"
              >
                {/* Year dot */}
                <div className="absolute left-2.5 md:left-6.5 top-1 w-3 h-3 rounded-full bg-primary border-glow" />

                <div className="mb-3">
                  <h3 className="font-heading text-2xl md:text-3xl font-bold text-primary">
                    {yearData.year}
                  </h3>
                  {yearData.ranking && (
                    <p className="text-sm text-muted-foreground mt-1">{yearData.ranking}</p>
                  )}
                </div>

                <div className="space-y-2">
                  {yearData.results.map((result, ri) => {
                    const Icon = getIcon(result.text);
                    return (
                      <div
                        key={ri}
                        className={`flex items-start gap-3 text-sm md:text-base ${result.highlight ? "text-foreground" : "text-muted-foreground"
                          }`}
                      >
                        <Icon
                          className={`w-4 h-4 mt-0.5 flex-shrink-0 ${result.highlight ? "text-primary" : "text-muted-foreground/50"
                            }`}
                        />
                        <span>{result.text}</span>
                      </div>
                    );
                  })}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default CareerTimeline;

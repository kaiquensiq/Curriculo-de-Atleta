import { motion } from "framer-motion";
import { FileText, Download, Trophy, Award, ClipboardList, Dumbbell } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

type Document = {
  name: string;
  file: string;
  icon: typeof FileText;
};

type Category = {
  id: string;
  label: string;
  docs: Document[];
};

const categories: Category[] = [
  {
    id: "participacao",
    label: "Declarações de Participação",
    docs: [
      { name: "Paulo Afonso Open", file: "/docs/declaracao-paulo-afonso-open.pdf", icon: Trophy },
      { name: "Arapiraca Open", file: "/docs/declaracao-arapiraca-open.pdf", icon: Trophy },
      { name: "Garanhuns Open", file: "/docs/declaracao-garanhuns-open.pdf", icon: Trophy },
      { name: "Petrolândia Open", file: "/docs/declaracao-petrolandia-open.pdf", icon: Trophy },
      { name: "Piranhas Open", file: "/docs/declaracao-piranhas-open.pdf", icon: Trophy },
      { name: "Tapera Open", file: "/docs/declaracao-tapera-open.pdf", icon: Trophy },
    ],
  },
  {
    id: "filiacao",
    label: "Filiação & Rankings",
    docs: [
      { name: "Certificado de Filiação FAT 2026", file: "/docs/certificado-filiacao-fat-2026.pdf", icon: Award },
      { name: "Comprovante FAT 2024", file: "/docs/comprovante-fat-2024.pdf", icon: Award },
      { name: "Comprovante FAT 2023", file: "/docs/comprovante-fat-2023.pdf", icon: Award },
      { name: "Comprovante FAT 2022", file: "/docs/comprovante-fat-2022.pdf", icon: Award },
      { name: "Comprovante FAT 2021", file: "/docs/comprovante-fat-2021.pdf", icon: Award },
    ],
  },
  {
    id: "outros",
    label: "Outros Documentos",
    docs: [
      { name: "Currículo Esportivo – Bolsa Atleta 2026", file: "/docs/curriculo-esportivo-bolsa-atleta-2026.pdf", icon: ClipboardList },
      { name: "Plano de Treinamento Anual", file: "/docs/plano-treinamento-anual.pdf", icon: Dumbbell },
    ],
  },
];

const DocumentsSection = () => {
  return (
    <section id="comprovantes" className="py-20 md:py-28 px-6 bg-gradient-dark">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="font-heading text-3xl md:text-5xl font-bold uppercase mb-2">
            Comprovantes de <span className="text-primary">Resultados</span>
          </h2>
          <p className="text-muted-foreground mb-4">
            Documentos oficiais que comprovam a trajetória esportiva.
          </p>
          <div className="w-16 h-1 bg-primary mb-10" />
        </motion.div>

        <Tabs defaultValue="participacao" className="w-full">
          <TabsList className="w-full flex flex-wrap h-auto gap-2 bg-transparent p-0 mb-8">
            {categories.map((cat) => (
              <TabsTrigger
                key={cat.id}
                value={cat.id}
                className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground bg-muted/30 text-muted-foreground border border-border/50 rounded-md px-4 py-2 text-sm uppercase tracking-wider font-heading"
              >
                {cat.label}
              </TabsTrigger>
            ))}
          </TabsList>

          {categories.map((cat) => (
            <TabsContent key={cat.id} value={cat.id}>
              <div className="grid gap-3">
                {cat.docs.map((doc, i) => {
                  const Icon = doc.icon;
                  return (
                    <motion.a
                      key={i}
                      href={doc.file}
                      target="_blank"
                      rel="noopener noreferrer"
                      initial={{ opacity: 0, y: 10 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.3, delay: i * 0.05 }}
                      className="flex items-center gap-4 p-4 rounded-lg border border-border/50 bg-card/50 hover:border-primary/50 hover:bg-card transition-colors group"
                    >
                      <div className="w-10 h-10 rounded-md bg-primary/10 flex items-center justify-center flex-shrink-0">
                        <Icon className="w-5 h-5 text-primary" />
                      </div>
                      <span className="text-sm md:text-base text-foreground flex-1">
                        {doc.name}
                      </span>
                      <Download className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors flex-shrink-0" />
                    </motion.a>
                  );
                })}
              </div>
            </TabsContent>
          ))}
        </Tabs>
      </div>
    </section>
  );
};

export default DocumentsSection;

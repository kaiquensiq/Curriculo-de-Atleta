import { motion } from "framer-motion";
import { MapPin, Mail, Instagram } from "lucide-react";

const FooterSection = () => {
  return (
    <footer id="contato" className="py-16 md:py-24 px-6 border-t border-border">
      <div className="max-w-5xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="font-heading text-3xl md:text-4xl font-bold uppercase mb-6">
            Kaíque <span className="text-primary">Siqueira</span>
          </h2>
          <p className="text-muted-foreground mb-8 max-w-lg mx-auto">
            Atleta de Tênis · 1ª Classe · Federação Alagoana de Tênis
          </p>

          <div className="flex flex-wrap items-center justify-center gap-6 text-sm text-muted-foreground">
            <span className="flex items-center gap-2">
              <MapPin className="w-4 h-4 text-primary" />
              Paulo Afonso – BA
            </span>
            <a
              href="https://www.instagram.com/kaiquensiq"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 hover:text-primary transition-colors"
            >
              <Instagram className="w-4 h-4 text-primary" />
              @kaiquensiq
            </a>
          </div>

          <div className="mt-12 pt-8 border-t border-border text-xs text-muted-foreground">
            © {new Date().getFullYear()} Kaíque Tavares Siqueira Rocha. Todos os direitos reservados.
          </div>
        </motion.div>
      </div>
    </footer>
  );
};

export default FooterSection;

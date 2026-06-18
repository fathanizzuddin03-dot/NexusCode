import React from "react";
import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";
import { useMediaQuery } from "usehooks-ts";
import PortfolioCard from "./PortfolioCard";

const projects = [
  {
    title: "TalenticsSim",
    tag: "Evaluation Engine",
    description: "Platform simulasi dan evaluasi talenta untuk kebutuhan rekrutmen serta pengembangan SDM.",
    tech: ["React", "Assessment", "Dashboard"],
    url: "https://talent-test-pulse.base44.app/",
  },
  {
    title: "Nusa Kata Flow",
    tag: "Language Learning",
    description: "Platform pembelajaran bahasa Indonesia dengan alur materi yang interaktif dan adaptif.",
    tech: ["React", "EdTech", "Interactive"],
    url: "https://nusa-kata-flow.base44.app/",
  },
  {
    title: "Apotika Smart Care",
    tag: "Healthcare",
    description: "Solusi pintar untuk apotek dengan manajemen stok, resep, dan pelayanan pelanggan.",
    tech: ["React", "Healthcare", "Management"],
    url: "https://apotika-smart-care.base44.app/",
  },
  {
    title: "Zealous Pure Sweet Flow",
    tag: "Business Platform",
    description: "Platform bisnis untuk industri kuliner dengan sistem pemesanan dan operasional yang efisien.",
    tech: ["React", "F&B", "Ordering"],
    url: "https://zealous-pure-sweet-flow.base44.app/",
  },
  {
    title: "Cendikia Muda Connect",
    tag: "Education Platform",
    description: "Platform yang menghubungkan pelajar dengan mentor dan sumber belajar berkualitas.",
    tech: ["React", "EdTech", "Mentorship"],
    url: "https://cendikia-muda-connect.base44.app/",
  },
];

export default function PortfolioSection({ screenshots }) {
  const isMobile = useMediaQuery("(max-width: 768px)");
  const columns = isMobile ? 1 : 2;

  const filteredProjects = screenshots
    ? projects.map((p, i) => ({
        ...p,
        screenshot: screenshots[i],
      })).filter((p) => p.screenshot)
    : projects;

  return (
    <section id="portfolio" className="relative py-28 bg-background overflow-hidden">
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-0 left-0 right-0 h-px bg-border" />
        <div className="absolute -top-20 right-0 w-[400px] h-[400px] rounded-full bg-primary/5 blur-3xl" />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-14"
        >
          <span className="inline-flex items-center gap-2 font-body text-sm font-semibold text-primary bg-primary/8 px-4 py-2 rounded-full mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-primary" />
            Portofolio
          </span>
          <h2 className="font-heading font-extrabold text-3xl sm:text-4xl text-foreground mb-4 tracking-tight">
            Karya Terbaik Kami
          </h2>
          <p className="text-base text-muted-foreground font-body max-w-2xl leading-relaxed">
            Setiap proyek yang kami kerjakan mewakili komitmen kami terhadap kualitas, inovasi, dan kepuasan klien. Dari startup hingga enterprise, kami telah membantu berbagai bisnis mewujudkan visi digital mereka.
          </p>
        </motion.div>

        <div className="grid gap-6" style={{ gridTemplateColumns: `repeat(${columns}, 1fr)` }}>
          {filteredProjects.map((project, i) => (
            <PortfolioCard key={project.title} project={project} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

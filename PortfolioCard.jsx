import React, { useState } from "react";
import { motion } from "framer-motion";
import { ExternalLink, Globe } from "lucide-react";

export default function PortfolioCard({ project, index }) {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 36 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ delay: index * 0.1, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="group"
    >
      <div
        className={`relative rounded-2xl overflow-hidden bg-white border transition-all duration-500 ${
          hovered
            ? "border-primary/30 shadow-xl shadow-primary/8"
            : "border-border shadow-sm shadow-slate-100"
        }`}
      >
        {/* Browser chrome */}
        <div className="flex items-center gap-3 px-4 py-3 bg-secondary/60 border-b border-border">
          <div className="flex gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-red-400/70" />
            <span className="w-2.5 h-2.5 rounded-full bg-yellow-400/70" />
            <span className="w-2.5 h-2.5 rounded-full bg-green-400/70" />
          </div>
          <div className="flex-1 mx-3">
            <div className="flex items-center gap-2 bg-white rounded-md px-3 py-1.5 max-w-xs mx-auto border border-border/60">
              <Globe size={11} className="text-muted-foreground shrink-0" />
              <span className="font-mono text-[11px] text-muted-foreground truncate">
                {project.url.replace("https://", "")}
              </span>
              <span className="ml-auto flex items-center gap-1 shrink-0">
                <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
                <span className="font-mono text-[10px] text-green-600 font-medium">Live</span>
              </span>
            </div>
          </div>
        </div>

        {/* Screenshot */}
        <div className="relative aspect-video overflow-hidden bg-gradient-to-br from-primary/20 via-blue-200/30 to-indigo-300/30">
          {project.screenshot && (
            <img
              src={project.screenshot}
              alt={project.title}
              className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.04]"
            />
          )}

          {/* Hover overlay */}
          <motion.div
            initial={false}
            animate={{ opacity: hovered ? 1 : 0 }}
            transition={{ duration: 0.3 }}
            className="absolute inset-0 bg-gradient-to-t from-foreground/90 via-foreground/60 to-transparent flex flex-col justify-end p-6"
          >
            <span className="inline-block font-body text-[11px] font-semibold text-primary bg-primary/15 backdrop-blur-sm border border-primary/20 px-3 py-1 rounded-full mb-3 w-fit">
              {project.tag}
            </span>
            <h3 className="font-heading font-bold text-xl text-white mb-2">{project.title}</h3>
            <p className="font-body text-sm text-white/75 leading-relaxed mb-4">{project.description}</p>
            <div className="flex items-center gap-2 flex-wrap mb-4">
              {project.tech.map((t) => (
                <span
                  key={t}
                  className="font-mono text-[11px] text-white/70 bg-white/10 backdrop-blur-sm border border-white/15 px-2.5 py-0.5 rounded-full"
                >
                  {t}
                </span>
              ))}
            </div>
            <a
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-heading text-sm font-semibold text-white hover:text-primary/80 transition-colors"
            >
              Kunjungi Proyek <ExternalLink size={14} />
            </a>
          </motion.div>
        </div>
      </div>

      {/* Label */}
      <div className="mt-4 flex items-start justify-between gap-4 px-1">
        <div>
          <h3 className="font-heading font-semibold text-sm text-foreground">{project.title}</h3>
          <p className="font-body text-xs text-muted-foreground mt-0.5">{project.tag}</p>
        </div>
        <a
          href={project.url}
          target="_blank"
          rel="noopener noreferrer"
          className="shrink-0 w-8 h-8 rounded-full border border-border flex items-center justify-center hover:border-primary hover:bg-primary/5 text-muted-foreground hover:text-primary transition-all"
        >
          <ExternalLink size={13} />
        </a>
      </div>
    </motion.div>
  );
}

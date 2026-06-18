import React from "react";
import { motion } from "framer-motion";
import { Rocket, Layers, Building2, ArrowRight, Check } from "lucide-react";

const tiers = [
  {
    icon: Rocket,
    label: "MVP / Launchpad",
    level: "01",
    description:
      "Validasi ide bisnis Anda dengan cepat. Produk minimum yang fungsional dan siap diluncurkan ke pasar.",
    features: [
      "Landing page profesional",
      "Fitur inti aplikasi",
      "Database & autentikasi",
      "Responsive design",
    ],
    featured: false,
    color: "bg-blue-50 border-blue-100",
    iconBg: "bg-blue-100",
    iconColor: "text-blue-600",
  },
  {
    icon: Layers,
    label: "Growth / Scale-Up",
    level: "02",
    description:
      "Tingkatkan produk dengan fitur lanjutan, integrasi pihak ketiga, dan optimasi performa.",
    features: [
      "Fitur lanjutan & AI",
      "Integrasi API eksternal",
      "Dashboard analytics",
      "Multi-role user system",
    ],
    featured: true,
    color: "bg-primary border-primary/20",
    iconBg: "bg-white/20",
    iconColor: "text-white",
  },
  {
    icon: Building2,
    label: "Enterprise Scale",
    level: "03",
    description:
      "Solusi skala besar untuk operasional bisnis kompleks dengan keamanan dan performa tinggi.",
    features: [
      "Arsitektur scalable",
      "Keamanan enterprise",
      "Custom workflow engine",
      "Support & maintenance",
    ],
    featured: false,
    color: "bg-violet-50 border-violet-100",
    iconBg: "bg-violet-100",
    iconColor: "text-violet-600",
  },
];

export default function ServicesSection() {
  return (
    <section id="services" className="relative py-28 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-secondary/40 pointer-events-none">
        <div className="absolute top-0 left-0 right-0 h-px bg-border" />
        <div className="absolute bottom-0 left-0 right-0 h-px bg-border" />
      </div>
      <div className="absolute -bottom-20 left-0 w-[400px] h-[400px] rounded-full bg-primary/5 blur-3xl pointer-events-none" />

      <div className="relative z-10 max-w-6xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16 max-w-2xl"
        >
          <span className="inline-flex items-center gap-2 font-body text-sm font-semibold text-primary bg-primary/8 px-4 py-2 rounded-full mb-5">
            <span className="w-1.5 h-1.5 rounded-full bg-primary" />
            Layanan & Budget
          </span>
          <h2 className="font-heading font-extrabold text-3xl sm:text-4xl lg:text-[2.75rem] text-foreground leading-tight tracking-tight">
            Fleksibel Sesuai{" "}
            <span className="text-primary">Budget Anda</span>
          </h2>
          <p className="mt-4 text-base text-muted-foreground font-body leading-relaxed">
            Bangun apa yang dibutuhkan sekarang, tingkatkan seiring pertumbuhan. Development modular — mulai kecil, scale besar.
          </p>
        </motion.div>

        {/* Cards */}
        <div className="grid md:grid-cols-3 gap-5 lg:gap-6">
          {tiers.map((tier, index) => (
            <motion.div
              key={tier.label}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.12, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className={`relative rounded-2xl border p-8 ${tier.color} transition-all duration-300 ${
                tier.featured ? "" : "hover:shadow-md hover:-translate-y-0.5"
              }`}
            >
              {tier.featured && (
                <div className="absolute -top-3 left-6">
                  <span className="inline-block font-body text-xs font-semibold text-white bg-foreground px-3 py-1 rounded-full shadow-sm">
                    ✦ Paling Populer
                  </span>
                </div>
              )}

              <div className={`w-12 h-12 rounded-xl ${tier.iconBg} flex items-center justify-center mb-6`}>
                <tier.icon size={22} className={tier.iconColor} />
              </div>

              <h3 className={`font-heading font-bold text-lg mb-3 ${tier.featured ? "text-white" : "text-foreground"}`}>
                {tier.label}
              </h3>
              <p className={`font-body text-sm leading-relaxed mb-6 ${tier.featured ? "text-white/80" : "text-muted-foreground"}`}>
                {tier.description}
              </p>

              <ul className="space-y-2.5 mb-8">
                {tier.features.map((f) => (
                  <li key={f} className="flex items-center gap-2.5">
                    <div className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 ${tier.featured ? "bg-white/20" : "bg-primary/10"}`}>
                      <Check size={11} className={tier.featured ? "text-white" : "text-primary"} />
                    </div>
                    <span className={`font-body text-sm ${tier.featured ? "text-white/90" : "text-foreground/80"}`}>{f}</span>
                  </li>
                ))}
              </ul>

              <a
                href="https://wa.me/6282124580926"
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center gap-2 font-heading text-sm font-semibold transition-all ${
                  tier.featured
                    ? "w-full justify-center py-3 bg-white text-primary rounded-xl hover:bg-white/90"
                    : "text-primary hover:gap-3"
                }`}
              >
                Konsultasi Gratis
                <ArrowRight size={15} />
              </a>
            </motion.div>
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-12 text-center font-body text-sm text-muted-foreground"
        >
          * Semua paket bisa disesuaikan. Hubungi kami untuk diskusi kebutuhan spesifik Anda.
        </motion.p>
      </div>
    </section>
  );
}

import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Code2, Palette, Rocket, Shield } from "lucide-react";

const features = [
  {
    icon: Code2,
    title: "Kode Bersih & Terstruktur",
    desc: "Arsitektur rapi, maintainable, dan scalable untuk pertumbuhan jangka panjang."
  },
  {
    icon: Palette,
    title: "Desain UI/UX Premium",
    desc: "Tampilan modern, interaktif, dan nyaman di mata pengguna."
  },
  {
    icon: Rocket,
    title: "Performa Cepat",
    desc: "Loading cepat, optimized assets, dan pengalaman pengguna yang mulus."
  },
  {
    icon: Shield,
    title: "Aman & Handal",
    desc: "Keamanan berlapis dan testing menyeluruh di setiap rilis."
  },
];

const container = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.12 } },
};

const item = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

function WhyCard({ icon: Icon, title, desc, index }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <motion.div
      ref={ref}
      variants={item}
      className="relative group overflow-hidden rounded-2xl border border-border bg-card p-6 transition-all hover:shadow-lg hover:shadow-primary/5 hover:-translate-y-1"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
      <div className="relative z-10">
        <div className="w-12 h-12 flex items-center justify-center rounded-xl bg-primary/8 mb-4 group-hover:bg-primary/15 transition-colors">
          <Icon size={22} className="text-primary" />
        </div>
        <h3 className="font-heading font-bold text-foreground text-lg mb-2">
          {title}
        </h3>
        <p className="font-body text-sm text-muted-foreground leading-relaxed">
          {desc}
        </p>
      </div>
    </motion.div>
  );
}

export default function WhyUsSection() {
  return (
    <section id="whyus" className="relative bg-secondary/40">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] rounded-full bg-primary/3 blur-3xl" />
      </div>

      <div className="relative py-28 lg:py-36">
        <div className="max-w-6xl mx-auto px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-14"
          >
            <span className="inline-flex items-center gap-2 font-body text-sm font-semibold text-primary bg-primary/8 px-4 py-2 rounded-full mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-primary" />
              Mengapa Kami
            </span>
            <h2 className="font-heading font-extrabold text-3xl sm:text-4xl text-foreground mb-4 tracking-tight">
              Bukan Sekedar Developer.
            </h2>
            <p className="text-base text-muted-foreground font-body max-w-xl mx-auto leading-relaxed">
              Kami menggabungkan keahlian teknis dan kreativitas untuk menghadirkan produk digital yang luar biasa.
            </p>
          </motion.div>

          <motion.div
            variants={container}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {features.map((f, i) => (
              <WhyCard key={f.title} {...f} index={i} />
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

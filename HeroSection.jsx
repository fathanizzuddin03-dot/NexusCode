import React from "react";
import { motion } from "framer-motion";
import { ArrowDown, Phone, Sparkles } from "lucide-react";

export default function HeroSection({ heroImage }) {
  const scrollToPortfolio = () => {
    const el = document.querySelector("#portfolio");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="hero" className="relative min-h-screen flex items-center overflow-hidden bg-background">
      {/* Soft gradient blobs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-[600px] h-[600px] rounded-full bg-primary/8 blur-3xl" />
        <div className="absolute -bottom-40 -left-40 w-[500px] h-[500px] rounded-full bg-blue-300/10 blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full bg-indigo-100/40 blur-3xl" />
      </div>

      {/* Subtle dot grid */}
      <div
        className="absolute inset-0 opacity-[0.035]"
        style={{
          backgroundImage: "radial-gradient(circle, #3b6bfa 1px, transparent 1px)",
          backgroundSize: "28px 28px",
        }}
      />

      <div className="relative z-10 max-w-6xl mx-auto px-6 lg:px-8 w-full pt-28 pb-20">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left — Copy */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="inline-flex items-center gap-2 mb-8 px-4 py-2 bg-primary/8 border border-primary/15 rounded-full"
            >
              <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
              <span className="font-body text-sm font-medium text-primary">
                Tersedia untuk Proyek Baru
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 32 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="font-heading font-extrabold text-foreground leading-[1.08] tracking-tight"
            >
              <span className="block text-4xl sm:text-5xl lg:text-[3.6rem] xl:text-[4rem]">
                Wujudkan Ide
              </span>
              <span className="block text-4xl sm:text-5xl lg:text-[3.6rem] xl:text-[4rem] mt-1">
                Digital Anda
              </span>
              <span className="block text-4xl sm:text-5xl lg:text-[3.6rem] xl:text-[4rem] mt-1 text-primary">
                Bersama Kami.
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.55, duration: 0.6 }}
              className="mt-7 text-lg text-muted-foreground font-body max-w-md leading-[1.75]"
            >
              Kami membangun website & aplikasi berkualitas tinggi yang disesuaikan dengan kebutuhan dan <span className="text-foreground font-medium">budget Anda</span>. Dari MVP sederhana hingga sistem enterprise.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7, duration: 0.6 }}
              className="mt-10 flex flex-col sm:flex-row gap-3"
            >
              <a
                href="https://wa.me/6282124580926"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 bg-primary text-white font-heading text-sm font-semibold rounded-full shadow-lg shadow-primary/25 hover:shadow-xl hover:shadow-primary/30 hover:bg-primary/90 transition-all"
              >
                <Sparkles size={16} />
                Mulai Proyek Sekarang
              </a>
              <button
                onClick={scrollToPortfolio}
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 bg-white border border-border text-foreground font-heading text-sm font-semibold rounded-full hover:border-primary/40 hover:shadow-md transition-all"
              >
                Lihat Portofolio
              </button>
            </motion.div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.9, duration: 0.6 }}
              className="mt-14 grid grid-cols-3 gap-6 pt-8 border-t border-border"
            >
              {[
                { value: "5+", label: "Proyek Live" },
                { value: "100%", label: "Custom Built" },
                { value: "Fleksibel", label: "Budget" },
              ].map((stat) => (
                <div key={stat.label}>
                  <div className="font-heading font-bold text-2xl lg:text-3xl text-foreground">
                    {stat.value}
                  </div>
                  <div className="font-body text-xs text-muted-foreground mt-1">
                    {stat.label}
                  </div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right — Floating Contact Card + Image */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="hidden lg:flex flex-col items-center gap-6"
          >
            {/* Hero image */}
            <div className="relative w-full">
              <div className="absolute -inset-4 bg-gradient-to-br from-primary/10 via-blue-100/20 to-indigo-100/20 rounded-3xl blur-2xl" />
              <div className="relative rounded-2xl overflow-hidden shadow-2xl shadow-primary/10 border border-border/50 bg-gradient-to-br from-primary/20 via-blue-200/30 to-indigo-300/30">
                {heroImage && <img
                  src={heroImage}
                  alt="Abstract digital art"
                  className="w-full h-64 object-cover"
                />}
              </div>
            </div>

            {/* Contact card */}
            <div className="relative w-full bg-white rounded-2xl border border-border shadow-lg shadow-slate-100 p-6">
              <div className="flex items-center gap-2 mb-4">
                <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                <span className="font-body text-xs font-medium text-green-600">
                  Siap Konsultasi Gratis
                </span>
              </div>
              <p className="font-body text-sm text-muted-foreground mb-3">Hubungi kami langsung</p>
              <a href="tel:082124580926" className="flex items-center gap-3 group">
                <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors shrink-0">
                  <Phone size={16} className="text-primary" />
                </div>
                <span className="font-heading font-bold text-xl text-foreground group-hover:text-primary transition-colors">
                  0821 2458 0926
                </span>
              </a>
              <a
                href="https://wa.me/6282124580926"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 block w-full text-center py-3 bg-primary text-white font-heading text-sm font-semibold rounded-xl hover:bg-primary/90 transition-colors shadow-md shadow-primary/20"
              >
                Chat via WhatsApp →
              </a>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll hint */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div animate={{ y: [0, 7, 0] }} transition={{ repeat: Infinity, duration: 2.2 }}>
          <ArrowDown size={18} className="text-muted-foreground/60" />
        </motion.div>
      </motion.div>
    </section>
  );
}

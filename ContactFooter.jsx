import React, { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { Phone, MessageCircle, ArrowUpRight } from "lucide-react";

const phoneDigits = "0821 2458 0926";

function AnimatedPhone() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const [displayed, setDisplayed] = useState("");

  useEffect(() => {
    if (!isInView) return;
    let i = 0;
    const interval = setInterval(() => {
      if (i <= phoneDigits.length) {
        setDisplayed(phoneDigits.slice(0, i));
        i++;
      } else {
        clearInterval(interval);
      }
    }, 45);
    return () => clearInterval(interval);
  }, [isInView]);

  return (
    <div ref={ref}>
      <a
        href="tel:082124580926"
        className="font-heading font-extrabold text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-foreground hover:text-primary transition-colors duration-400 tracking-tight block"
      >
        {displayed}
        <span className="animate-pulse text-primary">_</span>
      </a>
    </div>
  );
}

export default function ContactFooter() {
  return (
    <footer id="contact" className="relative overflow-hidden bg-background">
      <div className="absolute top-0 left-0 right-0 h-px bg-border" />

      {/* Blobs */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-20 left-1/2 -translate-x-1/2 w-[600px] h-[400px] rounded-full bg-primary/5 blur-3xl" />
      </div>

      {/* Contact Section */}
      <div className="relative py-28 lg:py-36">
        <div className="max-w-6xl mx-auto px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-10"
          >
            <span className="inline-flex items-center gap-2 font-body text-sm font-semibold text-primary bg-primary/8 px-4 py-2 rounded-full mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-primary" />
              Kontak
            </span>
            <h2 className="font-heading font-extrabold text-3xl sm:text-4xl text-foreground mb-3 tracking-tight">
              Mari Wujudkan Ide Anda.
            </h2>
            <p className="text-base text-muted-foreground font-body">
              Konsultasi gratis, tidak ada komitmen. Ceritakan proyek Anda.
            </p>
          </motion.div>

          <AnimatedPhone />

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="mt-10 flex flex-col sm:flex-row gap-3"
          >
            <a
              href="https://wa.me/6282124580926"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 px-8 py-4 bg-primary text-white font-heading text-sm font-semibold rounded-full shadow-lg shadow-primary/25 hover:shadow-xl hover:shadow-primary/30 hover:bg-primary/90 transition-all"
            >
              <MessageCircle size={18} />
              Chat via WhatsApp
            </a>
            <a
              href="tel:082124580926"
              className="inline-flex items-center justify-center gap-2.5 px-8 py-4 bg-white border border-border text-foreground font-heading text-sm font-semibold rounded-full hover:border-primary/40 hover:shadow-md transition-all"
            >
              <Phone size={18} />
              Telepon Langsung
            </a>
          </motion.div>

          {/* Trust note */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
            className="mt-12 flex items-center gap-3"
          >
            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
            <span className="font-body text-sm text-muted-foreground">
              Respon cepat · Konsultasi gratis · Harga transparan
            </span>
          </motion.div>
        </div>
      </div>

      {/* Footer bar */}
      <div className="border-t border-border">
        <div className="max-w-6xl mx-auto px-6 lg:px-8 py-7 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-md bg-primary flex items-center justify-center">
              <span className="text-white font-heading font-bold text-[10px]">RC</span>
            </div>
            <span className="font-heading font-bold text-foreground text-sm tracking-tight">
              RawCode Studio
            </span>
          </div>

          <p className="font-body text-xs text-muted-foreground">
            © {new Date().getFullYear()} RawCode Studio. Semua hak dilindungi.
          </p>

          <div className="flex items-center gap-5">
            <a
              href="https://wa.me/6282124580926"
              target="_blank"
              rel="noopener noreferrer"
              className="font-body text-xs text-muted-foreground hover:text-primary transition-colors inline-flex items-center gap-1"
            >
              WhatsApp <ArrowUpRight size={11} />
            </a>
            <a
              href="tel:082124580926"
              className="font-body text-xs text-muted-foreground hover:text-primary transition-colors inline-flex items-center gap-1"
            >
              Telepon <ArrowUpRight size={11} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
import { motion } from "framer-motion";
import { useRef } from "react";
import { useInView } from "framer-motion";
import { Link } from "react-router-dom";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ArrowLeft, Building2, Target, Handshake, Lightbulb } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Partner() {
  const heroRef = useRef(null);
  const isHeroInView = useInView(heroRef, { once: true });

  const opportunities = [
    {
      icon: Target,
      title: "Programe Personalizate",
      description: "Dezvoltă programe de training adaptate nevoilor specifice ale echipei tale"
    },
    {
      icon: Handshake,
      title: "Colaborare Strategică",
      description: "Construiți parteneriate pe termen lung care beneficiază ambele organizații"
    },
    {
      icon: Lightbulb,
      title: "Inovație Comună",
      description: "Lucrează cu noi la crearea de soluții inovatoare pentru educație și dezvoltare"
    }
  ];

  return (
    <main className="min-h-screen">
      <Navbar />

      {/* Hero Section */}
      <section
        ref={heroRef}
        className="relative pt-28 pb-12 bg-gradient-to-br from-brand-green/10 via-background to-brand-green/5 overflow-hidden"
      >
        <div className="container relative z-10">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={isHeroInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.4, delay: 0.1 }}
            className="mb-6"
          >
            <Link
              to="/#get-involved"
              onClick={() => window.scrollTo(0, 0)}
              className="inline-flex items-center gap-2 text-muted-foreground hover:text-brand-green transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              Înapoi la Implică-te
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isHeroInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="max-w-4xl"
          >
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-4">
              Devino <span className="text-brand-green">Partener</span>
            </h1>
            <p className="text-lg text-muted-foreground">
              Colaborează cu noi pentru a aduce programe de dezvoltare a abilităților sociale în comunitatea ta
            </p>
          </motion.div>
        </div>

        {/* Background Decorations */}
        <div className="absolute top-20 left-10 w-72 h-72 bg-brand-green/10 rounded-full blur-3xl" />
        <div className="absolute bottom-10 right-10 w-96 h-96 bg-brand-green/10 rounded-full blur-3xl" />
      </section>

      {/* Opportunities Section */}
      <section className="py-16 md:py-24 bg-background">
        <div className="container">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Oportunități de Parteneriat
            </h2>
            <p className="text-muted-foreground text-lg">
              Explorează diferitele moduri în care organizația ta poate colabora cu noi
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {opportunities.map((opp, index) => (
              <motion.div
                key={opp.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-card rounded-2xl p-8 border-2 border-brand-green/20 hover:border-brand-green/50 transition-all duration-300"
              >
                <opp.icon className="w-12 h-12 text-brand-green mb-4" />
                <h3 className="text-xl font-bold text-foreground mb-2">
                  {opp.title}
                </h3>
                <p className="text-muted-foreground">
                  {opp.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Partnership Types Section */}
      <section className="py-16 md:py-24 bg-card/50">
        <div className="container">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-12 text-center">
            Tipuri de Parteneriate
          </h2>

          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {[
              {
                title: "Parteneriat Educațional",
                items: [
                  "Integrare de programe în instituții",
                  "Training-uri personalizate",
                  "Dezvoltare curriculum",
                  "Resurse educaționale"
                ]
              },
              {
                title: "Parteneriat Corporativ",
                items: [
                  "CSR Programs",
                  "Employee engagement",
                  "Mentorship programs",
                  "Sprijin financiar"
                ]
              },
              {
                title: "Parteneriat Comunitar",
                items: [
                  "Programe locale",
                  "Voluntariat corporativ",
                  "Sponsorizări de proiecte",
                  "Suport în comunicare"
                ]
              },
              {
                title: "Parteneriat Tehnologic",
                items: [
                  "Platforme digitale",
                  "Suport IT",
                  "Tools și software",
                  "Consultanță tehnică"
                ]
              }
            ].map((type) => (
              <motion.div
                key={type.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                viewport={{ once: true }}
                className="bg-background rounded-2xl p-8 border border-border"
              >
                <h3 className="text-lg font-bold text-foreground mb-4">
                  {type.title}
                </h3>
                <ul className="space-y-2">
                  {type.items.map((item) => (
                    <li key={item} className="flex items-start gap-2 text-muted-foreground">
                      <span className="text-brand-green font-bold mt-1">✓</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-24 bg-background">
        <div className="container">
          <div className="text-center max-w-2xl mx-auto">
            <Building2 className="w-16 h-16 text-brand-green mx-auto mb-6" />
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
              Gata pentru Parteneriat?
            </h2>
            <p className="text-muted-foreground text-lg mb-8">
              Contactează-ne pentru a discuta despre cum putem lucra împreună și a crea impact durabil
            </p>
            <Button size="lg" className="bg-brand-green hover:bg-brand-green/90">
              Contactează-ne
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}

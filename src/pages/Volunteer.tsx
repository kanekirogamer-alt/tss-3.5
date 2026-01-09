import { motion } from "framer-motion";
import { useRef } from "react";
import { useInView } from "framer-motion";
import { Link } from "react-router-dom";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ArrowLeft, CheckCircle2, Users, Award, Globe } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Volunteer() {
  const heroRef = useRef(null);
  const isHeroInView = useInView(heroRef, { once: true });

  const benefits = [
    {
      icon: Award,
      title: "Dezvoltare Personală",
      description: "Dobândești noi abilități și experiență valoroasă în lucrul cu grupuri diverse"
    },
    {
      icon: Users,
      title: "Comunitate",
      description: "Faci parte dintr-o echipă dedicată schimbării pozitive în comunitate"
    },
    {
      icon: Globe,
      title: "Impact Global",
      description: "Contribui la proiecte internaționale cu oameni din toată Europa"
    }
  ];

  return (
    <main className="min-h-screen">
      <Navbar />

      {/* Hero Section */}
      <section
        ref={heroRef}
        className="relative pt-28 pb-12 bg-gradient-to-br from-brand-blue/10 via-background to-brand-blue/5 overflow-hidden"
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
              className="inline-flex items-center gap-2 text-muted-foreground hover:text-brand-blue transition-colors"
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
              Devino <span className="text-brand-blue">Voluntar</span>
            </h1>
            <p className="text-lg text-muted-foreground">
              Alătură-te echipei noastre și ajută la realizarea proiectelor comunitare care dezvoltă abilități sociale și educație financiară
            </p>
          </motion.div>
        </div>

        {/* Background Decorations */}
        <div className="absolute top-20 left-10 w-72 h-72 bg-brand-blue/10 rounded-full blur-3xl" />
        <div className="absolute bottom-10 right-10 w-96 h-96 bg-brand-blue/10 rounded-full blur-3xl" />
      </section>

      {/* Benefits Section */}
      <section className="py-16 md:py-24 bg-background">
        <div className="container">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              De ce să devii voluntar?
            </h2>
            <p className="text-muted-foreground text-lg">
              Voluntariatul oferă oportunități unice de dezvoltare personală și contribuție la comunitate
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {benefits.map((benefit, index) => (
              <motion.div
                key={benefit.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-card rounded-2xl p-8 border border-border hover:border-brand-blue/50 transition-all duration-300"
              >
                <benefit.icon className="w-12 h-12 text-brand-blue mb-4" />
                <h3 className="text-xl font-bold text-foreground mb-2">
                  {benefit.title}
                </h3>
                <p className="text-muted-foreground">
                  {benefit.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How to Join Section */}
      <section className="py-16 md:py-24 bg-card/50">
        <div className="container">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-12 text-center">
              Cum să te alături?
            </h2>

            <div className="space-y-6">
              {[
                { step: 1, title: "Completează formularul", description: "Spune-ne despre tine și ce tip de voluntariat te interesează" },
                { step: 2, title: "Interviu și evaluare", description: "Vom fi în legătură cu tine pentru a discuta despre rolul potrivit" },
                { step: 3, title: "Onboarding", description: "Te vom pregăti și te vom integra în echipa noastră" },
                { step: 4, title: "Începe voluntariatul", description: "Alătură-te proiectelor și fă diferență în comunitate" }
              ].map((item) => (
                <motion.div
                  key={item.step}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5 }}
                  viewport={{ once: true }}
                  className="flex gap-6 items-start"
                >
                  <div className="flex-shrink-0">
                    <div className="flex items-center justify-center w-12 h-12 rounded-full bg-brand-blue text-white font-bold">
                      {item.step}
                    </div>
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-foreground mb-1">
                      {item.title}
                    </h3>
                    <p className="text-muted-foreground">
                      {item.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-24 bg-background">
        <div className="container">
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
              Gata să faci o diferență?
            </h2>
            <p className="text-muted-foreground text-lg mb-8">
              Contactează-ne pentru a afla mai multe despre oportunități de voluntariat
            </p>
            <Button size="lg" className="bg-brand-blue hover:bg-brand-blue/90">
              Contactează-ne
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}

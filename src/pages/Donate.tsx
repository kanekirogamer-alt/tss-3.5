import { motion } from "framer-motion";
import { useRef } from "react";
import { useInView } from "framer-motion";
import { Link } from "react-router-dom";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ArrowLeft, Heart, Users, TrendingUp, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Donate() {
  const heroRef = useRef(null);
  const isHeroInView = useInView(heroRef, { once: true });

  const impactCards = [
    {
      icon: Users,
      amount: "€50",
      title: "O sesiune de workshop",
      description: "Sprijină o sesiune completă de training pentru 20-30 tineri"
    },
    {
      icon: TrendingUp,
      amount: "€150",
      title: "Program lunar",
      description: "Finanțează un program complet de educație financiară pentru o lună"
    },
    {
      icon: Zap,
      amount: "€500",
      title: "Proiect complet",
      description: "Ajută la realizarea unui proiect de schimb internațional pentru 5 tineri"
    }
  ];

  return (
    <main className="min-h-screen">
      <Navbar />

      {/* Hero Section */}
      <section
        ref={heroRef}
        className="relative pt-28 pb-12 bg-gradient-to-br from-brand-pink/10 via-background to-brand-pink/5 overflow-hidden"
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
              className="inline-flex items-center gap-2 text-muted-foreground hover:text-brand-pink transition-colors"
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
              Donează <span className="text-brand-pink">Cauzei</span>
            </h1>
            <p className="text-lg text-muted-foreground">
              Sprijinul tău financiar ajută mii de tineri și adulți să-și dezvolte abilități sociale și educație financiară
            </p>
          </motion.div>
        </div>

        {/* Background Decorations */}
        <div className="absolute top-20 left-10 w-72 h-72 bg-brand-pink/10 rounded-full blur-3xl" />
        <div className="absolute bottom-10 right-10 w-96 h-96 bg-brand-pink/10 rounded-full blur-3xl" />
      </section>

      {/* Impact Section */}
      <section className="py-16 md:py-24 bg-background">
        <div className="container">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Cum ajută donația ta?
            </h2>
            <p className="text-muted-foreground text-lg">
              Fiecare donație are un impact direct și măsurabil asupra programelor noastre
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {impactCards.map((card, index) => (
              <motion.div
                key={card.amount}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-card rounded-2xl p-8 border-2 border-brand-pink/20 hover:border-brand-pink/50 transition-all duration-300"
              >
                <card.icon className="w-12 h-12 text-brand-pink mb-4" />
                <div className="text-3xl font-bold text-brand-pink mb-2">
                  {card.amount}
                </div>
                <h3 className="text-xl font-bold text-foreground mb-2">
                  {card.title}
                </h3>
                <p className="text-muted-foreground">
                  {card.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Donate Section */}
      <section className="py-16 md:py-24 bg-card/50">
        <div className="container">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-12 text-center">
              De ce să donezi?
            </h2>

            <div className="space-y-8">
              {[
                { title: "Transparență", description: "Rapoarte regulate cu detalii despre cum sunt folosite donațiile" },
                { title: "Impact Măsurabil", description: "Urmărește direct cum ajuti tineri și adulți să-și schimbe viața" },
                { title: "Deducere Fiscală", description: "Donațiile pot fi deductibile fiscal în conformitate cu legislația locală" },
                { title: "Comunitate", description: "Fii parte dintr-o comunitate de oameni care cred în schimbarea pozitivă" }
              ].map((item) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5 }}
                  viewport={{ once: true }}
                  className="border-l-4 border-brand-pink pl-6"
                >
                  <h3 className="text-lg font-bold text-foreground mb-2">
                    {item.title}
                  </h3>
                  <p className="text-muted-foreground">
                    {item.description}
                  </p>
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
            <Heart className="w-16 h-16 text-brand-pink mx-auto mb-6" />
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
              Fă o donație azi
            </h2>
            <p className="text-muted-foreground text-lg mb-8">
              Alege suma și modul de donație care ți se potrivește cel mai bine
            </p>
            <Button size="lg" className="bg-brand-pink hover:bg-brand-pink/90">
              Donează Acum
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}

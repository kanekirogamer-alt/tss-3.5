import { motion } from "framer-motion";
import { useRef, useState } from "react";
import { useInView } from "framer-motion";
import { useParams, Link } from "react-router-dom";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ArrowLeft, X, Image as ImageIcon, Video, Play } from "lucide-react";

// Placeholder dissemination data
const disseminationData: Record<string, {
  title: string;
  photos: string[];
  videos: { thumbnail: string; url: string }[];
}> = {
  "project-1": {
    title: "Denumire Proiect 1",
    photos: Array(8).fill("/placeholder.svg"),
    videos: [
      { thumbnail: "/placeholder.svg", url: "#" },
      { thumbnail: "/placeholder.svg", url: "#" }
    ]
  },
  "project-2": {
    title: "Denumire Proiect 2",
    photos: Array(6).fill("/placeholder.svg"),
    videos: [{ thumbnail: "/placeholder.svg", url: "#" }]
  },
  "project-3": {
    title: "Denumire Proiect 3",
    photos: Array(4).fill("/placeholder.svg"),
    videos: []
  },
  "project-4": {
    title: "Denumire Proiect 4",
    photos: Array(5).fill("/placeholder.svg"),
    videos: []
  }
};

export default function ErasmusDissemination() {
  const { projectId } = useParams<{ projectId: string }>();
  const heroRef = useRef(null);
  const isHeroInView = useInView(heroRef, { once: true });
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<"photos" | "videos">("photos");

  const dissemination = projectId ? disseminationData[projectId] : null;

  if (!dissemination) {
    return (
      <main className="min-h-screen">
        <Navbar />
        <div className="container py-32 text-center">
          <h1 className="text-2xl font-bold text-foreground mb-4">Pagină negăsită</h1>
          <Link to="/erasmus" className="text-brand-blue hover:underline">
            Înapoi la proiecte ERASMUS+
          </Link>
        </div>
        <Footer />
      </main>
    );
  }

  return (
    <main className="min-h-screen">
      <Navbar />

      {/* Hero Section */}
      <section
        ref={heroRef}
        className="relative pt-28 pb-8 bg-gradient-to-br from-brand-blue/10 via-background to-brand-indigo/5"
      >
        <div className="container relative z-10">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={isHeroInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.4 }}
            className="mb-6"
          >
            <Link
              to={`/erasmus/${projectId}`}
              onClick={() => window.scrollTo(0, 0)}
              className="inline-flex items-center gap-2 text-muted-foreground hover:text-brand-blue transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              Înapoi la proiect
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isHeroInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-2">
              Diseminare
            </h1>
            <p className="text-muted-foreground">{dissemination.title}</p>
          </motion.div>
        </div>
      </section>

      {/* Tabs */}
      <section className="py-8 bg-background border-b border-border">
        <div className="container">
          <div className="flex gap-4">
            <button
              onClick={() => setActiveTab("photos")}
              className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-colors ${activeTab === "photos"
                  ? "bg-brand-blue text-white"
                  : "bg-secondary text-muted-foreground hover:text-foreground"
                }`}
            >
              <ImageIcon className="w-4 h-4" />
              Fotografii ({dissemination.photos.length})
            </button>
            <button
              onClick={() => setActiveTab("videos")}
              className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-colors ${activeTab === "videos"
                  ? "bg-brand-blue text-white"
                  : "bg-secondary text-muted-foreground hover:text-foreground"
                }`}
            >
              <Video className="w-4 h-4" />
              Video ({dissemination.videos.length})
            </button>
          </div>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="py-12 bg-background">
        <div className="container">
          {activeTab === "photos" ? (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {dissemination.photos.map((photo, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.3, delay: i * 0.05 }}
                  className="aspect-square rounded-xl overflow-hidden bg-secondary cursor-pointer hover:opacity-90 transition-opacity"
                  onClick={() => setSelectedImage(photo)}
                >
                  <img src={photo} alt={`Dissemination photo ${i + 1}`} className="w-full h-full object-cover" />
                </motion.div>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {dissemination.videos.map((video, i) => (
                <motion.a
                  key={i}
                  href={video.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.3, delay: i * 0.1 }}
                  className="group relative aspect-video rounded-xl overflow-hidden bg-secondary"
                >
                  <img src={video.thumbnail} alt={`Video ${i + 1}`} className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-black/40 flex items-center justify-center group-hover:bg-black/50 transition-colors">
                    <div className="w-16 h-16 rounded-full bg-white/90 flex items-center justify-center group-hover:scale-110 transition-transform">
                      <Play className="w-6 h-6 text-brand-blue ml-1" />
                    </div>
                  </div>
                </motion.a>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Lightbox */}
      {selectedImage && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center p-4"
          onClick={() => setSelectedImage(null)}
        >
          <button
            onClick={() => setSelectedImage(null)}
            className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/10 text-white flex items-center justify-center hover:bg-white/20 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
          <img
            src={selectedImage}
            alt="Full size"
            className="max-w-full max-h-[90vh] object-contain rounded-lg"
          />
        </motion.div>
      )}

      <Footer />
    </main>
  );
}
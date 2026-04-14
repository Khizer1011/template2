import { motion } from "motion/react";

const projects = [
  {
    title: "The Obsidian Residence",
    location: "London, UK",
    image:
      "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?q=80&w=2070&auto=format&fit=crop",
    size: "large",
  },
  {
    title: "Villa Ethereal",
    location: "Mykonos, GR",
    image:
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?q=80&w=2070&auto=format&fit=crop",
    size: "small",
  },
  {
    title: "The Marble Loft",
    location: "New York, USA",
    image:
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=2070&auto=format&fit=crop",
    size: "small",
  },
  {
    title: "Kyoto Retreat",
    location: "Kyoto, JP",
    image:
      "https://images.unsplash.com/photo-1600210491892-03d54c0aaf87?q=80&w=1974&auto=format&fit=crop",
    size: "large",
  },
];

export default function Portfolio() {
  return (
    <section id="projects" className="pb-24 md:pb-40 px-6 md:px-12 bg-surface">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 md:mb-24 gap-8">
          <motion.h2
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="font-serif text-5xl md:text-7xl tracking-tight max-w-xl text-on-surface"
          >
            Curated works from our{" "}
            <span className="italic font-light">global</span> portfolio
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-[10px] uppercase tracking-[0.3em] text-on-surface/40 font-bold"
          >
            View all projects (12)
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              className={`group relative overflow-hidden bg-stone-100 ${
                project.size === "large"
                  ? "md:col-span-8 h- md:h-150"
                  : "md:col-span-4 h- md:h-150"
              }`}
            >
              <img
                src={project.image}
                alt={project.title}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-8 md:p-12">
                <p className="text-white/70 text-[10px] uppercase tracking-[0.3em] mb-2">
                  {project.location}
                </p>
                <h4 className="text-white font-serif text-3xl md:text-4xl">
                  {project.title}
                </h4>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

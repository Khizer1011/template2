import { motion } from 'motion/react';

const stats = [
  { label: "Projects Delivered", value: "150+" },
  { label: "Global Awards", value: "24" },
  { label: "Years of Excellence", value: "12" },
  { label: "Artisan Partners", value: "45" }
];

export default function Stats() {
  return (
    <section className="py-24 bg-on-surface text-surface px-6 md:px-12">
      <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-12 md:gap-8">
        {stats.map((stat, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
            className="text-center md:text-left"
          >
            <h4 className="font-serif text-5xl md:text-6xl mb-4">{stat.value}</h4>
            <p className="text-[10px] uppercase tracking-[0.3em] text-surface/40 font-bold">{stat.label}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

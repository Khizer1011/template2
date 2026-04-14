import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';

const services = [
  {
    title: "Residential Design",
    description: "Private sanctuaries designed with a focus on harmony, comfort, and the personal narrative of the inhabitant.",
    image: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?q=80&w=1932&auto=format&fit=crop",
    delay: 0.1
  },
  {
    title: "Commercial Spaces",
    description: "Elevated environments for hospitality and enterprise that foster productivity and brand identity through materiality.",
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=2069&auto=format&fit=crop",
    delay: 0.2,
    offset: true
  },
  {
    title: "Bespoke Furniture",
    description: "Custom architectural pieces crafted from exceptional materials to provide a singular point of focus within a room.",
    image: "https://images.unsplash.com/photo-1538688525198-9b88f6f53126?q=80&w=1974&auto=format&fit=crop",
    delay: 0.3
  }
];

export default function Services() {
  return (
    <section id="services" className="py-24 md:py-40 px-6 md:px-12 bg-surface">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-16">
        {services.map((service, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: service.delay }}
            className={`group ${service.offset ? 'md:mt-24' : ''}`}
          >
            <div className="aspect-[4/5] bg-stone-200 mb-8 overflow-hidden">
              <img
                src={service.image}
                alt={service.title}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover grayscale transition-all duration-700 group-hover:scale-105 group-hover:grayscale-0"
              />
            </div>
            <h3 className="font-serif text-3xl mb-4 text-on-surface">{service.title}</h3>
            <p className="text-on-surface/60 leading-relaxed max-w-sm mb-6 text-sm">
              {service.description}
            </p>
            <div className="flex items-center gap-2 text-primary group-hover:translate-x-2 transition-transform duration-300">
              <span className="text-[10px] uppercase tracking-widest font-bold">Explore</span>
              <ArrowUpRight size={16} />
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

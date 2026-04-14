import { motion } from 'motion/react';

const steps = [
  {
    number: "01.",
    title: "Discovery & Concept",
    description: "We begin by understanding the soul of the space and the needs of its inhabitants. This phase culminates in a cohesive visual and material narrative."
  },
  {
    number: "02.",
    title: "Architectural Design",
    description: "Detailed technical drawings, material sourcing from global artisans, and 3D visualizations that bring the vision into precise focus."
  },
  {
    number: "03.",
    title: "Execution & Curation",
    description: "Seamless project management from the first stone laid to the final piece of bespoke furniture placed in its intended light."
  }
];

export default function Process() {
  return (
    <section id="about" className="py-24 md:py-40 bg-stone-100 px-6 md:px-12">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-16 md:gap-24 items-start">
        <div className="md:col-span-5 md:sticky md:top-32">
          <motion.span 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-[10px] uppercase tracking-[0.3em] text-on-surface/40 block mb-8 font-bold"
          >
            Our Philosophy
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-serif text-5xl md:text-6xl leading-[1.2] mb-12 text-on-surface"
          >
            A meticulous path to <span className="italic font-light">perfection.</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-lg text-on-surface/60 leading-relaxed max-w-md"
          >
            We follow a rigorous architectural methodology to ensure that every project is delivered with uncompromising quality and structural integrity.
          </motion.p>
        </div>
        
        <div className="md:col-span-7 flex flex-col gap-16 md:gap-24">
          {steps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              className="border-t border-outline/10 pt-12"
            >
              <span className="font-serif text-5xl md:text-7xl text-stone-300 block mb-8">{step.number}</span>
              <h3 className="font-serif text-3xl md:text-4xl mb-6 text-on-surface">{step.title}</h3>
              <p className="text-on-surface/60 leading-relaxed text-lg">
                {step.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

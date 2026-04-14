import { motion } from "motion/react";
import { Quote } from "lucide-react";

export default function Testimonials() {
  return (
    <section className="py-32 md:py-60 bg-surface px-6 md:px-12 overflow-hidden">
      <div className="max-w-7xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="mb-12 flex justify-center"
        >
          <Quote size={60} className="text-stone-200" />
        </motion.div>

        <div className="max-w-4xl mx-auto">
          <motion.h3
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-serif text-3xl md:text-[2.5rem] leading-[1.4] mb-12 italic text-on-surface"
          >
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Sapiente
            tenetur unde odit laborum, dolor quam natus distinctio culpa
            consectetur delectus error iusto dignissimos, inventore quia sit
            eaque harum nihil reprehenderit!{" "}
          </motion.h3>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
          >
            <p className="text-[10px] uppercase tracking-[0.3em] font-bold text-on-surface">
              lorem ipsum
            </p>
            <p className="text-on-surface/40 text-[10px] uppercase tracking-widest mt-2">
              lorem ipsum
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

import { motion } from "motion/react";
import { MapPin, Phone, Mail } from "lucide-react";

export default function Contact() {
  return (
    <section id="contact" className="pb-24 md:pb-40 px-6 md:px-12 bg-surface">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 md:gap-24">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="bg-stone-100 p-8 md:p-16 lg:p-24"
        >
          <h2 className="font-serif text-4xl md:text-5xl mb-12 text-on-surface">
            Let's discuss <br />
            your <span className="italic font-light">vision.</span>
          </h2>
          <form className="space-y-10">
            <div className="relative">
              <label className="text-[10px] uppercase tracking-[0.2em] text-on-surface/40 mb-2 block font-bold">
                Name
              </label>
              <input
                type="text"
                className="w-full bg-transparent border-0 border-b border-outline/30 py-4 px-0 focus:ring-0 focus:border-primary transition-all text-lg outline-none"
                placeholder="Enter your full name"
              />
            </div>
            <div className="relative">
              <label className="text-[10px] uppercase tracking-[0.2em] text-on-surface/40 mb-2 block font-bold">
                Email Address
              </label>
              <input
                type="email"
                className="w-full bg-transparent border-0 border-b border-outline/30 py-4 px-0 focus:ring-0 focus:border-primary transition-all text-lg outline-none"
                placeholder="Email@example.com"
              />
            </div>
            <div className="relative">
              <label className="text-[10px] uppercase tracking-[0.2em] text-on-surface/40 mb-2 block font-bold">
                Message
              </label>
              <textarea
                rows={4}
                className="w-full bg-transparent border-0 border-b border-outline/30 py-4 px-0 focus:ring-0 focus:border-primary transition-all text-lg outline-none resize-none"
                placeholder="How can we help?"
              />
            </div>
            <button
              type="submit"
              className="bg-on-surface text-surface px-12 py-5 uppercase tracking-[0.2em] text-[10px] font-bold hover:bg-primary transition-colors duration-300"
            >
              Send Inquiry
            </button>
          </form>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="flex flex-col gap-12"
        >
          <div className="h-full bg-stone-200 overflow-hidden min-h-75 md:min-h-100 relative">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d241316.67776363!2d73.74673!3d15.2993265!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bbfba106336b741%3A0xeaf01a9c19ab0f33!2sValpoi%2C+Goa!5e0!3m2!1sen!2sin!4v1713000000000!5m2!1sen!2sin"
              width="100%"
              height="100%"
              style={{ border: 0, filter: "grayscale(1) opacity(0.5)" }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="absolute inset-0 w-full h-full"
              title="Goa, India"
            />
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <div className="w-12 h-12 bg-on-surface rounded-full flex items-center justify-center text-surface shadow-2xl">
                <MapPin size={24} />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div>
              <h4 className="text-[10px] uppercase tracking-[0.2em] text-on-surface/40 mb-4 font-bold flex items-center gap-2">
                <MapPin size={12} /> Studio Location
              </h4>
              <p className="text-lg leading-relaxed text-on-surface">
                <br />
                GOA INDIA
                <br />
              </p>
            </div>
            <div>
              <h4 className="text-[10px] uppercase tracking-[0.2em] text-on-surface/40 mb-4 font-bold flex items-center gap-2">
                <Mail size={12} /> Connect
              </h4>
              <p className="text-lg leading-relaxed text-on-surface">
                <br />
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

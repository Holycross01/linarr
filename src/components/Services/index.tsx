"use client";

import { motion, easeOut } from "framer-motion";
import { Instagram, Facebook, Youtube } from "lucide-react";



const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.2, duration: 0.8, ease: easeOut },
  }),
};

const services = [
  {
    title: "3D Animation Production",
    description:
      "Original animated series, short films, and cinematic projects that entertain audiences across Africa and beyond.",
    icon: "🎬",
  },
  {
    title: "Commercial Animation & Advertising",
    description:
      "Creative, engaging, and memorable animated ads that give brands a fresh African voice.",
    icon: "📺",
  },
  {
    title: "Character Design & Worldbuilding",
    description:
      "Unique African-inspired characters and universes tailored to your story or brand.",
    icon: "🎨",
  },
  {
    title: "Educational Animation",
    description:
      "Fun and engaging content for schools, NGOs, and platforms that teach and impact knowledge through stories.",
    icon: "📚",
  },
  {
    title: "Partnerships & Licensing",
    description:
      "Collaborations with artists, filmmakers, and global distributors looking to amplify African narratives.",
    icon: "🤝",
  },
];

const ServicesPageComp = () => {
  return (
    <section id="services" className="pt-16 md:pt-20 lg:pt-28 ]">
      <div className="container space-y-20">
        
        {/* Hero Banner */}
        <div className="relative bg-[url('/images/serv-cat-back.jpg')] bg-cover bg-center rounded-xl py-20 text-center text-white">
          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: easeOut }}
            viewport={{ once: false }}
            className="text-4xl md:text-5xl font-bold"
          >
            Our Creativity. Your Story.
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: easeOut, delay: 0.2 }}
            viewport={{ once: false }}
            className="mt-4 text-lg max-w-2xl mx-auto"
          >
            At Linar Studios, we don’t just animate — we breathe life into ideas.
            From commercial campaigns to original African storytelling, our
            services are built to entertain, inspire, and deliver impact.
          </motion.p>
          <img
            src="/images/serv-cat.jpg"
            alt="Character in action"
            className="mx-auto mt-10 rounded-lg shadow-lg"
          />
        </div>

        {/* Services Grid */}
        <div>
          <h2 className="text-2xl font-bold text-center mb-12">What We Offer</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, i) => (
              <motion.div
                key={i}
                className="p-6 bg-[var(--color-primary)] shadow rounded-lg text-center hover:shadow-xl transition"
                variants={cardVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: false }}
                custom={i}
              >
                <div className="text-4xl mb-4">{service.icon}</div>
                <h3 className="text-xl font-semibold mb-2">{service.title}</h3>
                <p className="text-gray-600">{service.description}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Extra Services Image */}
        <div className="text-center my-[1rem]">
          <img
            src="/images/SERVICES.png"
            alt="More Services"
            className="rounded-lg shadow-lg mx-auto"
          />
        </div>

        {/* CTA Section */}
        <div className="relative bg-amber-600 text-white rounded-xl py-16 px-8 text-center mb-[1rem]">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Looking to bring your story to life? Let’s create magic together.
          </h2>
          <div className="flex flex-wrap justify-center gap-4">
            <a
              href="/contact"
              className="px-6 py-3 bg-white text-amber-600 font-semibold rounded-md shadow hover:bg-gray-100 transition"
            >
              Contact Us
            </a>
            <a
              href="mailto:linar.cr8@gmail.com"
              className="px-6 py-3 bg-amber-700 font-semibold rounded-md shadow hover:bg-amber-800 transition"
            >
              Email Us
            </a>
            <a
              href="https://wa.me/2348012345678"
              target="_blank"
              className="px-6 py-3 bg-green-600 font-semibold rounded-md shadow hover:bg-green-700 transition"
            >
              WhatsApp
            </a>
          </div>

          {/* Socials */}
          <div className="flex justify-center gap-6 mt-8">
            <a href="https://www.instagram.com/linarnimationtv?igsh=NmJza2RkOTRla3Fh&utm_source=qr" target="_blank" className="hover:opacity-80">
              <Instagram />
            </a>
            <a href="#" target="_blank" className="hover:opacity-80">
              <Facebook />
            </a>
            <a href="https://www.youtube.com/@linarnimationtv" target="_blank" className="hover:opacity-80">
              <Youtube />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServicesPageComp;

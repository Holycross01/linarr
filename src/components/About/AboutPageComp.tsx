"use client";

import { motion, easeOut } from "framer-motion";

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.3, duration: 0.8, ease: easeOut },
  }),
};

// const teamMembers = [
//   {
//     name: "Amina Yusuf",
//     role: "Creative Director",
//     image: "https://thispersondoesnotexist.com/image", // AI placeholder
//   },
//   {
//     name: "Tunde Adewale",
//     role: "Lead Animator",
//     image: "https://thispersondoesnotexist.com/image", // AI placeholder
//   },
//   {
//     name: "Ngozi Okafor",
//     role: "Producer",
//     image: "https://thispersondoesnotexist.com/image", // AI placeholder
//   },
//   {
//     name: "Kwame Mensah",
//     role: "Technical Director",
//     image: "https://thispersondoesnotexist.com/image", // AI placeholder
//   },
// ];

const AboutPageComp = () => {
  return (
    <section id="about" className="pt-16 md:pt-20 lg:pt-28">
      <div className="container space-y-16">
        
        {/* Hero Banner */}
        <div className="relative bg-[url('https://source.unsplash.com/1600x900/?african,pattern')] bg-cover bg-center rounded-xl py-20 text-center text-white">
          <h1 className="text-4xl md:text-5xl font-bold">
            African Stories. Global Stage.
          </h1>
          <p className="mt-4 text-lg max-w-2xl mx-auto">
            Linar Studios – The Future of African 3D Animation
          </p>
        </div>

        {/* Our Story */}
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="relative aspect-video w-full rounded-lg shadow-lg overflow-hidden">
            <iframe
              className="absolute top-0 left-0 w-full h-full rounded-lg"
              src="https://www.youtube.com/embed/SD1tk-0F4FA"
              title="CEO Talk - Linar Studios"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            ></iframe>
          </div>
          <div>
            <h2 className="text-2xl font-bold mb-4">Our Story</h2>
            <p className="text-gray-600 mb-4">
              Born in Nigeria, raised by culture, and powered by technology — Linar Studios is Africa’s indigenous 3D animation powerhouse. 
              What started as a vision to tell stories differently has grown into a studio that delivers premium animated content for Africans at home and abroad.
            </p>
          </div>
        </div>

        {/* Vision & Mission */}
        <div>
          <h2 className="text-2xl font-bold text-center mb-8">Vision & Mission</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <motion.div
              className="p-6 bg-white shadow rounded-lg"
              variants={cardVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: false }}
              custom={0}
            >
              <h3 className="text-xl font-semibold mb-2">Our Vision</h3>
              <p className="text-gray-600">
                To become the leading 3D animation giant of Africa, recognized globally for delivering original stories with humor and soul — celebrating African identity, entertaining audiences, and inspiring generations.
              </p>
            </motion.div>
            <motion.div
              className="p-6 bg-white shadow rounded-lg"
              variants={cardVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: false }}
              custom={1}
            >
              <h3 className="text-xl font-semibold mb-2">Our Mission</h3>
              <ul className="list-disc list-inside text-gray-600 space-y-2">
                <li>Tell African stories that resonate locally and globally.</li>
                <li>Bring African life, culture, and traditions to the screen through 3D animation.</li>
                <li>Inspire the next generation of African creatives to dream big.</li>
                <li>Redefine animation in Africa through innovation, creativity, and cultural authenticity.</li>
              </ul>
            </motion.div>
          </div>
        </div>

        {/* Impact Section */}
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-2xl font-bold mb-4">Our Impact</h2>
          <p className="text-gray-600">
            Through Linarnimation TV, we’ve built a space where African families laugh, reflect, and see themselves represented in animation. 
            We are not just animators; we are culture keepers and storytellers, shaping Africa’s image for the global stage.
          </p>
        </div>

        {/* Team Section */}
        {/* <div>
          <h2 className="text-2xl font-bold text-center mb-10">Our Team</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {teamMembers.map((member, i) => (
              <motion.div
                key={i}
                className="flex flex-col items-center text-center"
                variants={cardVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: false }}
                custom={i}
              >
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-32 h-32 rounded-full object-cover shadow-lg"
                />
                <h3 className="mt-4 text-lg font-semibold">{member.name}</h3>
                <p className="text-gray-600 text-sm">{member.role}</p>
              </motion.div>
            ))}
          </div>
        </div> */}
      </div>
    </section>
  );
};

export default AboutPageComp;

// app/page.jsx
"use client";
import { motion, useScroll, useTransform } from "framer-motion";
import { FaInstagram, FaEnvelope, FaBehance } from "react-icons/fa";
import { SiAdobephotoshop, SiAdobeillustrator, SiCoreldraw, SiCanva } from "react-icons/si";
import { useRef } from "react";
import Image from "next/image";

export default function Home() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["0 1", "1.2 1"],
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const opacity = useTransform(scrollYProgress, [0, 1], [1, 0]);

  const container = {
    hidden: { opacity: 0 },
    show: { opacity: 1, transition: { staggerChildren: 0.07, delayChildren: 0.1 } },
  };

  const item = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { duration: 0.35, ease: "easeOut" } },
  };

  return (
    <main className="bg-neutral-950 text-white font-sans overflow-x-hidden">
      {/* HERO SECTION */}
      <section className="h-screen flex flex-col justify-center items-center text-center relative overflow-hidden px-4 sm:px-6 md:px-8">
        {/* Background */}
        <motion.div
          initial={{ scale: 1.1, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="absolute inset-0 z-0 bg-cover bg-center"
          style={{ backgroundImage: "url('/assets/c.jpg')" }}
        />

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          className="relative z-10 font-extrabold tracking-widest text-4xl sm:text-5xl md:text-6xl"
        >
          Robby Fabian
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.4, ease: "easeOut" }}
          className="mt-4 text-neutral-300 relative z-10 text-base sm:text-lg md:text-xl"
        >
          {`Hi, I'm Robby Fabian / Mikoo Katsunagi, I'm a graphic designer from Indonesia.`}
        </motion.p>

        <motion.div
          style={{ y, opacity }}
          className="absolute w-64 sm:w-96 md:w-[500px] h-64 sm:h-96 md:h-[500px] bg-green-400/10 rounded-full blur-3xl"
        />
      </section>

      {/* ABOUT SECTION */}
      <section ref={ref} className="max-w-full sm:max-w-4xl md:max-w-5xl mx-auto py-20 sm:py-28 px-4 sm:px-6 md:px-8 relative">
        <motion.h2
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          viewport={{ once: true }}
          className="text-2xl sm:text-3xl md:text-3xl font-bold text-green-400 mb-6"
        >
          About Me
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          viewport={{ once: true }}
          className="text-neutral-300 leading-relaxed text-sm sm:text-base md:text-lg"
        >
          {`Hello, my name is `}
          <span className="text-green-400 font-semibold">Robby Fabian</span>
          {`. I am a passionate Graphic Designer from Indonesia. I specialize in sports-themed and minimalistic designs, with over 3 years of experience in creating engaging visual content for social media and branding. My focus is on delivering impactful, modern, and visually attractive works.`}
        </motion.p>
      </section>

      {/* SOFTWARE SECTION */}
      <section className="max-w-full sm:max-w-5xl md:max-w-5xl mx-auto py-20 sm:py-28 px-4 sm:px-6 md:px-8 relative">
        <motion.h2
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          viewport={{ once: true }}
          className="text-2xl sm:text-3xl md:text-3xl font-bold text-green-400 mb-10"
        >
          Software
        </motion.h2>
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 md:gap-6"
        >
          {[{ icon: <SiAdobephotoshop />, name: "Photoshop" },
            { icon: <SiAdobeillustrator />, name: "Illustrator" },
            { icon: <SiCoreldraw />, name: "Corel Draw" },
            { icon: <SiCanva />, name: "Canva" }].map((tool, i) => (
            <motion.div
  key={i}
  variants={{
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { duration: 0.35, ease: "easeOut" } },
  }}
  whileHover={{ scale: 1.1, rotate: 2 }}
  className="flex flex-col items-center bg-neutral-900 rounded-xl p-4 sm:p-6 md:p-6 shadow-lg"
>
  <div className="text-3xl sm:text-4xl md:text-4xl text-green-400">{tool.icon}</div>
  <p className="mt-2 sm:mt-3 md:mt-3 text-sm sm:text-base md:text-base">{tool.name}</p>
</motion.div>

          ))}
        </motion.div>
      </section>

      {/* PORTFOLIO SECTION */}
      <section className="max-w-full sm:max-w-6xl md:max-w-6xl mx-auto py-20 sm:py-28 px-4 sm:px-6 md:px-8 relative">
        <h2 className="text-2xl sm:text-3xl md:text-3xl font-bold text-green-400 mb-8 sm:mb-10">Portfolio</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6 md:gap-8">
          {[{ img: "/portofolio/HuoHuo.jpg", title: "Anime Poster" },
            { img: "/portofolio/Lingsha.jpg", title: "Anime Poster" },
            { img: "/portofolio/Yunli.jpg", title: "Anime Poster" },
            { img: "/portofolio/Layla.jpg", title: "Anime Poster" },
            { img: "/portofolio/YOUHU.jpg", title: "Anime Poster" },
            { img: "/portofolio/sparkle.jpg", title: "Anime Poster" },
            { img: "/portofolio/Parisien.jpg", title: "Sports Poster" },
            { img: "/portofolio/Liverpool.jpg", title: "Sports Poster" },
            { img: "/portofolio/Real-Madrid.jpg", title: "Sports Poster" }].map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.35, delay: i * 0.05, ease: "easeOut" }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.98 }}
              className="relative overflow-hidden rounded-xl shadow-lg"
            >
              <Image
                src={item.img}
                alt={item.title}
                width={500}
                height={300}
                className="w-full h-auto object-cover rounded-xl"
              />
              <motion.div
                initial={{ opacity: 0 }}
                whileHover={{ opacity: 1 }}
                transition={{ duration: 0.2, ease: "easeOut" }}
                className="absolute inset-0 bg-black/60 flex items-center justify-center"
              >
                <p className="text-sm sm:text-base md:text-lg font-semibold">{item.title}</p>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* FOOTER */}
      <footer className="py-8 sm:py-10 border-t border-neutral-800 text-center relative">
        <p className="mb-4 text-sm sm:text-base md:text-base">© {new Date().getFullYear()} Robby Fabian</p>
        <div className="flex justify-center gap-4 sm:gap-6 text-xl sm:text-2xl">
          <a href="mailto:robbyfabian20@gmail.com" className="hover:text-green-400"><FaEnvelope /></a>
          <a href="https://www.behance.net/rrqfabian" target="_blank" className="hover:text-green-400"><FaBehance /></a>
          <a href="https://www.instagram.com/mikoograph_?igsh=cWN0eTc1MzF6Y3dn" target="_blank" className="hover:text-green-400"><FaInstagram /></a>
        </div>
      </footer>
    </main>
  );
}

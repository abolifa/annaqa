"use client";

import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative w-full h-screen flex items-center justify-center overflow-hidden"
      dir="rtl"
    >
      <div className="absolute inset-0">
        <img
          src="/images/bg.png"
          alt=""
          className="w-full h-full object-cover"
        />
      </div>

      <div className="absolute inset-0 bg-linear-to-b from-black/70 via-black/60 to-black/80" />
      <div className="relative z-20 text-center px-6">
        <motion.img
          src="/meta/icon-white.png"
          alt="Logo"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
          className="w-32 h-32 mx-auto mb-6"
        />
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.4, ease: [0.2, 0.7, 0.3, 1] }}
          className="text-xl md:text-4xl font-bold text-white leading-[1.4]"
        >
          شركة النقاء المميزة الذهبية
          <br />
          <span className="text-white">
            لاستيراد مواد البناء والمواد الصحية
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.6, delay: 0.2 }}
          className="mt-2 text-sm md:text-base text-gray-300 leading-loose"
        >
          نقدم لكم منتجات بناء موثوقة، مواد صحية عالية الجودة،
          <br /> وحلول احترافية تناسب جميع المشاريع السكنية والتجارية.
        </motion.p>

        <motion.a
          href="#about"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.6, delay: 0.4 }}
          className="inline-block mt-10 px-10 py-3 bg-amber-500 text-black rounded-full font-semibold text-sm md:text-base hover:bg-custom2 transition shadow-lg"
        >
          اكتشف المزيد
        </motion.a>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 0.25, y: 0 }}
        transition={{ duration: 3 }}
        className="absolute bottom-0 w-full h-40 bg-linear-to-t from-black"
      />
    </section>
  );
}

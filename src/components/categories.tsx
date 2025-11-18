"use client";

import { motion } from "framer-motion";

const categories = [
  {
    image: "/categories/file_1.jpg",
  },
  {
    image: "/categories/file_7.jpg",
  },
  {
    image: "/categories/file_8.jpg",
  },
  {
    image: "/categories/file_14.jpg",
  },
  {
    image: "/categories/file_15.png",
  },
  {
    image: "/categories/file_16.jpg",
  },
  {
    image: "/categories/file_18.jpg",
  },
  {
    image: "/categories/file_21.jpg",
  },
  {
    image: "/categories/file_26.jpg",
  },
  {
    image: "/categories/file_27.jpg",
  },
  {
    image: "/categories/file.jpg",
  },
  {
    image: "/categories/file_13.jpg",
  },
];

const Categories = () => {
  return (
    <section
      id="categories"
      className="relative w-full py-28 bg-linear-to-b from-background via-muted/10 to-background overflow-hidden"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(247,4,30,0.08),transparent_70%)]" />
      <div className="container mx-auto px-6 text-center relative z-10">
        <motion.h2
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-2xl md:text-4xl font-bold mb-12 text-blue-900"
        >
          منتجاتنا
        </motion.h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {categories.map((cat, index) => (
            <motion.div
              key={cat.image}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.15 }}
              viewport={{ once: true }}
              className="group relative rounded-3xl overflow-hidden border border-border shadow-xl"
            >
              <a href="#contact" className="w-full h-full">
                <img
                  src={cat.image}
                  alt={index.toString()}
                  className="w-full h-full object-contain"
                />
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Categories;

"use client";

import { motion } from "framer-motion";

const About = () => {
  return (
    <section
      id="about"
      className="relative w-full py-28 md:py-36 bg-linear-to-b from-background via-muted/20 to-background overflow-hidden"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,rgba(247,4,30,0.12),transparent_70%)] pointer-events-none" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(247,4,30,0.12),transparent_65%)] pointer-events-none" />

      <div className="container mx-auto px-6 grid md:grid-cols-2 gap-16 items-center relative z-10">
        <motion.div
          initial={{ opacity: 0, x: -60 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
          className="space-y-7"
        >
          <h2 className="text-4xl md:text-5xl font-bold leading-tight text-blue-900">
            من نحن
          </h2>

          <p className="text-base text-muted-foreground text-justify leading-relaxed">
            تأسست{" "}
            <span className="font-semibold text-foreground">
              شركة النقاء المميزة الذهبية لاستيراد مواد البناء والمواد الصحية
            </span>{" "}
            لتكون من الشركات الرائدة في ليبيا بمجال استيراد وتوريد مواد البناء
            والمواد الصحية بأعلى جودة ومعايير عالمية، مقدّمة حلولًا متكاملة
            للمشاريع السكنية والتجارية.
          </p>

          <p className="text-base text-muted-foreground text-justify leading-relaxed">
            تعتمد الشركة على أفضل المصانع العالمية، وتلتزم بتوفير منتجات موثوقة
            تلبي احتياجات السوق الليبي، مع التركيز على الجودة، المتانة، والخدمة
            الاحترافية قبل وأثناء وبعد البيع.
          </p>

          <a
            href="#categories"
            className="px-12 py-3 bg-gray-900 text-white font-semibold rounded-full shadow-lg hover:bg-blue-900 transition-all duration-300"
          >
            اعرف أكثر
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 60 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
          viewport={{ once: true }}
          className="relative flex justify-center"
        >
          <div className="relative w-full max-w-lg h-[440px] cursor-pointer">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(42,44,111,0.15),transparent_70%)] blur-2xl rounded-full" />

            <div className="absolute top-0 right-0 w-full h-[80%] rounded-3xl overflow-hidden shadow-2xl border border-border">
              <img
                src="/images/about-1.png"
                alt=""
                className="object-cover w-full h-full"
              />
            </div>

            <div className="absolute -bottom-6 -left-6 w-28 h-28 rounded-full bg-blue-900/20 blur-2xl" />
            <div className="absolute -top-6 -right-6 w-20 h-20 rounded-full bg-blue-900/20 blur-2xl" />
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;

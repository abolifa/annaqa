"use client";

import { motion } from "framer-motion";
import { ShieldCheck, Boxes, Star, Truck } from "lucide-react";

const features = [
  {
    title: "جودة عالمية معتمدة",
    text: "نستورد منتجات بمعايير أوروبية عالية من أفضل المصانع حول العالم.",
    icon: ShieldCheck,
  },
  {
    title: "تنوع كبير في المنتجات",
    text: "نوفر جميع مستلزمات البناء والمواد الصحية لتلبية احتياجات المشاريع المختلفة.",
    icon: Boxes,
  },
  {
    title: "ثقة ومصداقية",
    text: "خبرة طويلة في السوق الليبي جعلتنا من العلامات الموثوقة لدى العملاء والمقاولين.",
    icon: Star,
  },
  {
    title: "توريد سريع ومنتظم",
    text: "شبكة توريد قوية لضمان وصول المنتجات في الوقت المناسب وبأفضل حالة.",
    icon: Truck,
  },
];

const WhyUs = () => {
  return (
    <section
      id="whyus"
      className="relative w-full py-28 bg-linear-to-b from-background via-muted/10 to-background overflow-hidden"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,rgba(247,4,30,0.08),transparent_75%)]" />

      <div className="container mx-auto px-6 relative z-10">
        <motion.h2
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-2xl md:text-4xl font-bold text-center mb-16 text-blue-900"
        >
          لماذا نحن؟
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {features.map((feat, i) => {
            const Icon = feat.icon;
            return (
              <motion.div
                key={feat.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: i * 0.15 }}
                viewport={{ once: true }}
                className="group p-8 rounded-3xl border border-border shadow-xl bg-white hover:bg-gray-100 transition"
              >
                <div className="flex justify-center mb-6">
                  <Icon className="w-8 h-8 text-blue-900 group-hover:scale-110 transition duration-500" />
                </div>

                <h3 className="text-base font-semibold text-center mb-4">
                  {feat.title}
                </h3>

                <p className="text-muted-foreground text-center text-sm">
                  {feat.text}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default WhyUs;

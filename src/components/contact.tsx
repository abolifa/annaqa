"use client";

import { motion } from "framer-motion";
import { Phone, Mail, MapPin } from "lucide-react";
import { useState } from "react";

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
    to: "info@alnqaalmmyza.com.ly",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    await fetch("https://eratech.com.ly/send-form.php", {
      method: "POST",
      body: new FormData(e.target as HTMLFormElement),
    });

    setForm({
      name: "",
      email: "",
      message: "",
      to: "info@alnqaalmmyza.com.ly",
    });
  };

  return (
    <section
      id="contact"
      className="relative w-full py-20 bg-linear-to-b from-background via-muted/10 to-background overflow-hidden"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(247,4,30,0.06),transparent_80%)]" />

      <div className="container mx-auto px-6 grid lg:grid-cols-2 gap-16 relative z-10">
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="space-y-6"
        >
          <h2 className="text-2xl md:text-4xl font-bold text-blue-900">
            تواصل معنا
          </h2>

          <p className="text-muted-foreground text-sm md:text-base leading-relaxed">
            يسعدنا تواصلكم معنا للحصول على استفسارات أو عروض أسعار في شركة
            النقاء المميزة الذهبية لاستيراد مواد البناء والمواد الصحية.
          </p>

          <div className="space-y-4 pt-4">
            <div className="flex items-center gap-3">
              <Phone className="w-5 h-5" />
              <a
                dir="ltr"
                href="tel:+218912113430"
                className="text-sm md:text-base text-foreground underline"
              >
                +218 91 211 3430
              </a>
            </div>

            <div className="flex items-center gap-3">
              <Mail className="w-5 h-5" />
              <a
                href="mailto:info@alnqaalmmyza.com.ly"
                className="text-sm md:text-base text-foreground underline"
              >
                info@alnqaalmmyza.com.ly
              </a>
            </div>

            <div className="flex items-center gap-3">
              <MapPin className="w-5 h-5" />
              <span className="text-sm md:text-base text-foreground">
                أبوخصاب - زليتن | ليبيا
              </span>
            </div>
          </div>

          <div className="rounded-2xl overflow-hidden shadow-xl border border-border">
            <iframe
              width="100%"
              height="260"
              style={{ border: 0 }}
              loading="lazy"
              allowFullScreen
              referrerPolicy="no-referrer-when-downgrade"
              src="https://www.google.com/maps?q=32.4091488370347,14.570414078646786&hl=ar&z=16&output=embed"
            ></iframe>
          </div>
        </motion.div>

        <motion.form
          onSubmit={handleSubmit}
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="bg-white p-8 md:p-10 rounded-3xl shadow-2xl space-y-5 border border-border"
        >
          <input type="hidden" name="to" value={form.to} />

          <div>
            <label className="text-sm font-semibold block mb-1">الاسم</label>
            <input
              name="name"
              value={form.name}
              onChange={handleChange}
              className="w-full p-3 rounded-lg border text-sm focus:outline-none focus:ring-2 focus:ring-blue-900"
              required
            />
          </div>

          <div>
            <label className="text-sm font-semibold block mb-1">
              البريد الإلكتروني
            </label>
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              className="w-full p-3 rounded-lg border text-sm focus:outline-none focus:ring-2 focus:ring-blue-900"
              required
            />
          </div>

          <div>
            <label className="text-sm font-semibold block mb-1">الرسالة</label>
            <textarea
              name="message"
              value={form.message}
              onChange={handleChange}
              className="w-full p-3 rounded-lg border h-32 resize-none text-sm focus:outline-none focus:ring-2 focus:ring-blue-900"
              required
            />
          </div>

          <button
            type="submit"
            className="w-full py-3 bg-blue-900 text-white text-sm md:text-base font-semibold rounded-lg hover:bg-blue-700 shadow-md transition"
          >
            إرسال
          </button>
        </motion.form>
      </div>
    </section>
  );
}

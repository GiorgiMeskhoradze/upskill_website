import { useState } from "react";
import { Button } from "@/components/ui/button";
import { useI18n } from "@/lib/i18n";
import { courses } from "@/lib/courses";
import ScrollReveal from "@/components/ScrollReveal";
import { GraduationCap, Send } from "lucide-react";
import { toast } from "sonner";

export default function EnrollPage() {
  const { lang, t } = useI18n();
  const [form, setForm] = useState({ name: "", email: "", phone: "", course: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success(lang === "ka" ? "განაცხადი გაგზავნილია!" : "Application submitted!");
    setForm({ name: "", email: "", phone: "", course: "" });
  };

  const inputClass =
    "w-full h-12 px-4 rounded-lg bg-muted border border-border text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary transition-shadow";

  return (
    <main className="pt-24 pb-20 min-h-screen flex items-center">
      <div className="container mx-auto px-4 max-w-lg">
        <ScrollReveal>
          <div className="text-center mb-10">
            <div className="w-16 h-16 rounded-2xl gradient-bg flex items-center justify-center mx-auto mb-6">
              <GraduationCap className="w-8 h-8 text-primary-foreground" />
            </div>
            <h1 className="text-3xl md:text-4xl font-black mb-2">{t("enroll", "title")}</h1>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={0.1}>
          <form onSubmit={handleSubmit} className="glass-card rounded-2xl p-8 space-y-4">
            <input
              required
              placeholder={t("enroll", "fullName")}
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className={inputClass}
            />
            <input
              required
              type="email"
              placeholder={t("contact", "email")}
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className={inputClass}
            />
            <input
              required
              placeholder={t("contact", "phone")}
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
              className={inputClass}
            />
            <select
              required
              value={form.course}
              onChange={(e) => setForm({ ...form, course: e.target.value })}
              className={`${inputClass} appearance-none cursor-pointer`}
            >
              <option value="" disabled>
                {t("enroll", "selectCourse")}
              </option>
              {courses.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name[lang]} — ₾{c.price}
                </option>
              ))}
            </select>
            <Button variant="gradient" size="lg" type="submit" className="w-full mt-2">
              <Send className="w-4 h-4" /> {t("enroll", "submit")}
            </Button>
          </form>
        </ScrollReveal>
      </div>
    </main>
  );
}

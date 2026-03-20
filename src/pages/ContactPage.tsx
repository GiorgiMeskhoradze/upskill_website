import { useState } from "react";
import { Phone, Mail, MapPin, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useI18n } from "@/lib/i18n";
import ScrollReveal from "@/components/ScrollReveal";
import { toast } from "sonner";

export default function ContactPage() {
  const { t } = useI18n();
  const [form, setForm] = useState({ name: "", email: "", phone: "", message: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success(t("contact", "send") + " ✓");
    setForm({ name: "", email: "", phone: "", message: "" });
  };

  const inputClass =
    "w-full h-11 px-4 rounded-lg bg-muted border border-border text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary transition-shadow";

  return (
    <main className="pt-24 pb-20">
      <div className="container mx-auto px-4">
        <ScrollReveal>
          <h1 className="text-4xl md:text-5xl font-black text-center mb-4">{t("contact", "title")}</h1>
        </ScrollReveal>

        <div className="grid md:grid-cols-2 gap-12 mt-12 max-w-5xl mx-auto">
          {/* Form */}
          <ScrollReveal direction="left">
            <form onSubmit={handleSubmit} className="space-y-4">
              <input
                required
                placeholder={t("contact", "name")}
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
                placeholder={t("contact", "phone")}
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                className={inputClass}
              />
              <textarea
                required
                rows={5}
                placeholder={t("contact", "message")}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                className={`${inputClass} h-auto py-3 resize-none`}
              />
              <Button variant="gradient" size="lg" type="submit" className="w-full h-10">
                <Send className="w-4 h-4" /> {t("contact", "send")}
              </Button>
            </form>
          </ScrollReveal>

          {/* Info + Map */}
          <ScrollReveal direction="right">
            <div className="space-y-6">
              <div className="glass-card rounded-xl p-6 space-y-4">
                <a href="tel:+995592889979" className="flex items-center gap-3 text-sm text-muted-foreground hover:text-primary transition-colors">
                  <Phone className="w-5 h-5 text-primary" /> 592 88 99 79
                </a>
                <a href="mailto:upskillacademy.info@gmail.com" className="flex items-center gap-3 text-sm text-muted-foreground hover:text-primary transition-colors">
                  <Mail className="w-5 h-5 text-primary" /> upskillacademy.info@gmail.com
                </a>
                <div className="flex items-start gap-3 text-sm text-muted-foreground">
                  <MapPin className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                  თბილისი, საქართველო, უბანი 2477
                </div>
              </div>
              <div className="rounded-xl overflow-hidden border border-border/50 aspect-video">
                <iframe
                  title="UpSkill Academy Location"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d95348.95792692498!2d44.6932839!3d41.7151377!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x40440cd7e64f626b%3A0x61d084ede2576ea3!2sTbilisi!5e0!3m2!1sen!2sge!4v1"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </main>
  );
}

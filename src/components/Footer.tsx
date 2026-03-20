import { Link } from "react-router-dom";
import { Phone, Mail, MapPin } from "lucide-react";
import { useI18n } from "@/lib/i18n";

export default function Footer() {
  const { t } = useI18n();
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border/40 bg-card/40">
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg gradient-bg flex items-center justify-center font-black text-primary-foreground text-xs">
                US
              </div>
              <span className="font-bold text-lg">
                UpSkill<span className="gradient-text"> Academy</span>
              </span>
            </div>
            <p className="text-muted-foreground text-sm leading-relaxed max-w-xs">
              {t("hero", "subtitle")}
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-foreground mb-4">{t("footer", "quickLinks")}</h4>
            <div className="flex flex-col gap-2.5">
              {[
                { to: "/courses", label: t("nav", "courses") },
                { to: "/about", label: t("nav", "about") },
                { to: "/contact", label: t("nav", "contact") },
                { to: "/enroll", label: t("nav", "enroll") },
              ].map((l) => (
                <Link
                  key={l.to}
                  to={l.to}
                  className="text-sm text-muted-foreground hover:text-primary transition-colors"
                >
                  {l.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold text-foreground mb-4">{t("footer", "contactInfo")}</h4>
            <div className="flex flex-col gap-3 text-sm text-muted-foreground">
              <a href="tel:+995592889979" className="flex items-center gap-2 hover:text-primary transition-colors">
                <Phone className="w-4 h-4" /> 592 88 99 79
              </a>
              <a href="mailto:upskillacademy.info@gmail.com" className="flex items-center gap-2 hover:text-primary transition-colors">
                <Mail className="w-4 h-4" /> upskillacademy.info@gmail.com
              </a>
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 mt-0.5 shrink-0" /> თბილისი, საქართველო
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-border/30 text-center text-sm text-muted-foreground">
          © {year} UpSkill Academy. {t("footer", "rights")}.
        </div>
      </div>
    </footer>
  );
}

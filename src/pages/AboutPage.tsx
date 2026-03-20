import { Target, Zap, Users, HeartHandshake, GraduationCap, Clock } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import ScrollReveal from "@/components/ScrollReveal";

export default function AboutPage() {
  const { lang, t } = useI18n();

  const reasons = lang === "ka"
    ? [
        { icon: GraduationCap, title: "პრაქტიკული სწავლება", desc: "ყველა კურსი მოიცავს რეალურ პროექტებს და პრაქტიკულ დავალებებს." },
        { icon: Users, title: "გამოცდილი მენტორები", desc: "ინდუსტრიაში მოქმედი პროფესიონალები გიზიარებენ ცოდნას." },
        { icon: Zap, title: "სწრაფი შედეგი", desc: "კურსდამთავრებულთა 94% იწყებს მუშაობას 3 თვეში." },
        { icon: Clock, title: "მოქნილი გრაფიკი", desc: "ისწავლე შენთვის მოსახერხებელ დროს, ჰიბრიდულ ფორმატში." },
        { icon: HeartHandshake, title: "კარიერული მხარდაჭერა", desc: "CV-ს მომზადება, ინტერვიუებისთვის მომზადება და სამსახურის შოვნაში დახმარება." },
        { icon: Target, title: "ინდუსტრიასთან კავშირი", desc: "პარტნიორ კომპანიებთან ურთიერთობა სტაჟირებისთვის." },
      ]
    : [
        { icon: GraduationCap, title: "Practical Learning", desc: "Every course includes real projects and hands-on assignments." },
        { icon: Users, title: "Expert Mentors", desc: "Industry professionals share their knowledge and experience." },
        { icon: Zap, title: "Fast Results", desc: "94% of graduates start working within 3 months." },
        { icon: Clock, title: "Flexible Schedule", desc: "Learn at your own pace in a hybrid format." },
        { icon: HeartHandshake, title: "Career Support", desc: "CV preparation, interview coaching, and job placement assistance." },
        { icon: Target, title: "Industry Connections", desc: "Partnerships with companies for internships." },
      ];

  const team = lang === "ka"
    ? [
        { name: "ლევან მეტრეველი", role: "დამფუძნებელი & CEO", initials: "ლმ" },
        { name: "ანა გიორგაძე", role: "აკადემიური დირექტორი", initials: "აგ" },
        { name: "დავით ჩიქოვანი", role: "ტექნოლოგიების ხელმძღვანელი", initials: "დჩ" },
      ]
    : [
        { name: "Levan Metreveli", role: "Founder & CEO", initials: "LM" },
        { name: "Ana Giorgadze", role: "Academic Director", initials: "AG" },
        { name: "Davit Chikovani", role: "Head of Technology", initials: "DC" },
      ];

  return (
    <main className="pt-24 pb-20">
      <div className="container mx-auto px-4">
        {/* Mission */}
        <ScrollReveal>
          <div className="text-center max-w-3xl mx-auto mb-20">
            <h1 className="text-4xl md:text-5xl font-black mb-6">{t("about", "title")}</h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              {lang === "ka"
                ? "UpSkill Academy დაარსდა 2023 წელს თბილისში, მიზნით — ქართველ ახალგაზრდებს მისცეს ციფრული უნარები და შესაძლებლობა, დაიწყონ კარიერა ტექნოლოგიების სფეროში. ჩვენ გვწამს, რომ განათლება უნდა იყოს პრაქტიკული, ხელმისაწვდომი და შედეგზე ორიენტირებული."
                : "UpSkill Academy was founded in 2023 in Tbilisi with the goal of giving Georgian youth digital skills and the opportunity to start careers in tech. We believe education should be practical, accessible, and results-driven."}
            </p>
          </div>
        </ScrollReveal>

        {/* Why Us */}
        <ScrollReveal>
          <h2 className="text-3xl font-black text-center mb-12">{t("about", "whyUs")}</h2>
        </ScrollReveal>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-24">
          {reasons.map((r, i) => (
            <ScrollReveal key={i} delay={i * 0.07}>
              <div className="glass-card rounded-xl p-6 h-full">
                <r.icon className="w-8 h-8 text-primary mb-4" />
                <h3 className="font-bold text-foreground mb-2">{r.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{r.desc}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>

        {/* Team */}
        <ScrollReveal>
          <h2 className="text-3xl font-black text-center mb-12">{t("about", "team")}</h2>
        </ScrollReveal>
        <div className="grid sm:grid-cols-3 gap-6 max-w-3xl mx-auto">
          {team.map((m, i) => (
            <ScrollReveal key={i} delay={i * 0.1}>
              <div className="glass-card rounded-xl p-6 text-center">
                <div className="w-16 h-16 rounded-full gradient-bg flex items-center justify-center text-primary-foreground font-bold text-lg mx-auto mb-4">
                  {m.initials}
                </div>
                <h3 className="font-bold">{m.name}</h3>
                <p className="text-sm text-muted-foreground">{m.role}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </main>
  );
}

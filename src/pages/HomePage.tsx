import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, Users, BookOpen, Award, Star, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useI18n } from "@/lib/i18n";
import { courses } from "@/lib/courses";
import CourseCard from "@/components/CourseCard";
import ScrollReveal from "@/components/ScrollReveal";
import { useState, useEffect, useRef } from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

function AnimatedCounter({ target, suffix = "" }: { target: number; suffix?: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const started = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true;
          let start = 0;
          const step = Math.ceil(target / 40);
          const interval = setInterval(() => {
            start += step;
            if (start >= target) {
              setCount(target);
              clearInterval(interval);
            } else {
              setCount(start);
            }
          }, 30);
        }
      },
      { threshold: 0.5 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [target]);

  return (
    <span ref={ref} className="tabular-nums">
      {count}
      {suffix}
    </span>
  );
}

export default function HomePage() {
  const { lang, t } = useI18n();

  const stats = [
    { value: 500, suffix: "+", label: t("stats", "students"), icon: Users },
    { value: 12, suffix: "+", label: t("stats", "courses"), icon: BookOpen },
    { value: 94, suffix: "%", label: t("stats", "success"), icon: Award },
    { value: 15, suffix: "+", label: t("stats", "mentors"), icon: Star },
  ];

  const faqs = lang === "ka" ? [
    { q: "რა ხანგრძლივობისაა კურსები?", a: "კურსების ხანგრძლივობა იწყება 2 თვიდან და მიდის 5 თვემდე, კურსის შინაარსის მიხედვით." },
    { q: "საჭიროა თუ არა წინასწარი ცოდნა?", a: "კურსების უმეტესობა შექმნილია დამწყებებისთვის. საშუალო დონის კურსებისთვის საჭიროა ბაზისური ცოდნა." },
    { q: "როგორ მიმდინარეობს სწავლა?", a: "სწავლა მიმდინარეობს ჰიბრიდულ ფორმატში — ლექციები, პრაქტიკული დავალებები და მენტორის მხარდაჭერა." },
    { q: "გაიცემა თუ არა სერტიფიკატი?", a: "დიახ, კურსის წარმატებით დასრულების შემდეგ გაიცემა UpSkill Academy-ის სერტიფიკატი." },
  ] : [
    { q: "How long are the courses?", a: "Courses range from 2 to 5 months depending on the curriculum." },
    { q: "Do I need prior knowledge?", a: "Most courses are beginner-friendly. Intermediate courses require basic knowledge." },
    { q: "How does learning work?", a: "Learning is hybrid — lectures, practical assignments, and mentor support." },
    { q: "Do you issue certificates?", a: "Yes, upon successful completion you receive an UpSkill Academy certificate." },
  ];

  const testimonials = lang === "ka" ? [
    { name: "გიორგი მესხორაძე", role: "ვებ დეველოპერი", text: "UpSkill-მა ცხოვრება შემიცვალა. 4 თვეში დამწყებიდან დეველოპერამდე მივედი." },
    { name: "გიორგი ბაქრაძე", role: "UI/UX დიზაინერი", text: "პრაქტიკული მიდგომა და მენტორების მხარდაჭერა შესანიშნავი იყო." },
    { name: "მარიამ კვარაცხელია", role: "მარკეტინგის სპეციალისტი", text: "კურსის დასრულების შემდეგ მაშინვე ვიპოვე სამსახური." },
  ] : [
    { name: "Giorgi Meskhoradze", role: "Web Developer", text: "UpSkill changed my life. In 4 months I went from beginner to developer." },
    { name: "Giorgi Bakradze", role: "UI/UX Designer", text: "The practical approach and mentor support were outstanding." },
    { name: "Mariam Kvaratskhelia", role: "Marketing Specialist", text: "I found a job immediately after completing the course." },
  ];

  const [email, setEmail] = useState("");

  return (
    <main>
      {/* Hero */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div className="hero-glow hero-glow-orange animate-pulse-glow -top-20 -left-40" />
        <div className="hero-glow hero-glow-purple animate-pulse-glow -bottom-20 -right-40" />
        
        <div className="container mx-auto px-4 text-center relative z-10 pt-20">
          <motion.div
            initial={{ opacity: 0, y: 30, filter: "blur(8px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-primary/30 bg-primary/5 text-sm text-primary mb-8">
              <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
              {lang === "ka" ? "რეგისტრაცია ღიაა" : "Enrollment Open"}
            </div>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30, filter: "blur(8px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="text-4xl sm:text-5xl md:text-7xl font-black leading-[1.05] tracking-tight text-balance mb-6 max-w-4xl mx-auto"
          >
            {lang === "ka" ? (
              <>
                ისწავლე <span className="gradient-text">მოთხოვნადი</span> პროფესია მოკლე დროში
              </>
            ) : (
              <>
                Learn <span className="gradient-text">In-Demand</span> Professions Fast
              </>
            )}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.25 }}
            className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 text-pretty"
          >
            {t("hero", "subtitle")}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.35 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <Button variant="gradient" size="lg" asChild className="h-10">
              <Link to="/enroll">
                {t("hero", "cta")} <ArrowRight className="w-5 h-5" />
              </Link>
            </Button>
            <Button variant="outline" size="lg" asChild className="h-10">
              <Link to="/courses">{t("hero", "explore")}</Link>
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Stats */}
      <section className="section-padding">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((s, i) => (
              <ScrollReveal key={i} delay={i * 0.08}>
                <div className="glass-card rounded-xl p-6 text-center">
                  <s.icon className="w-6 h-6 text-primary mx-auto mb-3" />
                  <div className="text-3xl md:text-4xl font-black gradient-text mb-1">
                    <AnimatedCounter target={s.value} suffix={s.suffix} />
                  </div>
                  <p className="text-sm text-muted-foreground">{s.label}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Courses */}
      <section className="section-padding">
        <div className="container mx-auto px-4">
          <ScrollReveal>
            <h2 className="text-3xl md:text-4xl font-black text-center mb-4 text-balance">
              {t("courses", "title")}
            </h2>
          </ScrollReveal>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-12">
            {courses.slice(0, 6).map((c, i) => (
              <ScrollReveal key={c.id} delay={i * 0.07}>
                <CourseCard course={c} />
              </ScrollReveal>
            ))}
          </div>
          <div className="text-center mt-10">
            <Button variant="outline" size="lg" asChild className="h-10">
              <Link to="/courses">
                {t("courses", "viewAll")} <ArrowRight className="w-4 h-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="section-padding bg-card/30">
        <div className="container mx-auto px-4">
          <ScrollReveal>
            <h2 className="text-3xl md:text-4xl font-black text-center mb-12 text-balance">
              {t("testimonials", "title")}
            </h2>
          </ScrollReveal>
          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((tm, i) => (
              <ScrollReveal key={i} delay={i * 0.1}>
                <div className="glass-card rounded-xl p-6 h-full flex flex-col">
                  <div className="flex gap-1 mb-4">
                    {[...Array(5)].map((_, j) => (
                      <Star key={j} className="w-4 h-4 fill-primary text-primary" />
                    ))}
                  </div>
                  <p className="text-foreground/90 text-sm leading-relaxed flex-1 mb-4">"{tm.text}"</p>
                  <div>
                    <div className="w-10 h-10 rounded-full gradient-bg flex items-center justify-center text-primary-foreground font-bold text-sm mb-2">
                      {tm.name.charAt(0)}
                    </div>
                    <p className="font-semibold text-sm">{tm.name}</p>
                    <p className="text-xs text-muted-foreground">{tm.role}</p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section-padding">
        <div className="container mx-auto px-4 max-w-2xl">
          <ScrollReveal>
            <h2 className="text-3xl md:text-4xl font-black text-center mb-12 text-balance">
              {t("faq", "title")}
            </h2>
          </ScrollReveal>
          <ScrollReveal delay={0.1}>
            <Accordion type="single" collapsible className="space-y-3">
              {faqs.map((f, i) => (
                <AccordionItem key={i} value={`faq-${i}`} className="glass-card rounded-xl border-border/50 px-5">
                  <AccordionTrigger className="text-sm font-semibold hover:no-underline py-4">
                    {f.q}
                  </AccordionTrigger>
                  <AccordionContent className="text-sm text-muted-foreground pb-4">
                    {f.a}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </ScrollReveal>
        </div>
      </section>

      {/* Newsletter */}
      <section className="section-padding bg-card/30">
        <div className="container mx-auto px-4 max-w-lg text-center">
          <ScrollReveal>
            <Send className="w-8 h-8 text-primary mx-auto mb-4" />
            <h2 className="text-2xl md:text-3xl font-black mb-3">{t("newsletter", "title")}</h2>
            <div className="flex gap-2 mt-6">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={t("newsletter", "placeholder")}
                className="flex-1 h-11 px-4 rounded-lg bg-muted border border-border text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
              />
              <Button variant="gradient">{t("newsletter", "button")}</Button>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding">
        <div className="container mx-auto px-4">
          <ScrollReveal>
            <div className="gradient-bg rounded-2xl p-10 md:p-16 text-center">
              <h2 className="text-3xl md:text-4xl font-black text-primary-foreground mb-4 text-balance">
                {lang === "ka" ? "მზად ხარ კარიერის შესაცვლელად?" : "Ready to Change Your Career?"}
              </h2>
              <p className="text-primary-foreground/80 mb-8 max-w-lg mx-auto">
                {lang === "ka"
                  ? "შემოგვიერთდი და დაიწყე შენი გზა ტექნოლოგიებში დღესვე."
                  : "Join us and start your journey in tech today."}
              </p>
              <Button
                size="lg"
                className="bg-background text-foreground hover:bg-background/90 shadow-lg h-10"
                asChild
              >
                <Link to="/enroll">
                  {t("hero", "cta")} <ArrowRight className="w-5 h-5" />
                </Link>
              </Button>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </main>
  );
}

import { useState } from "react";
import { useI18n } from "@/lib/i18n";
import { courses } from "@/lib/courses";
import CourseCard from "@/components/CourseCard";
import ScrollReveal from "@/components/ScrollReveal";

const categories = ["all", "programming", "design", "marketing", "data", "business"];

export default function CoursesPage() {
  const [active, setActive] = useState("all");
  const { t } = useI18n();

  const filtered = active === "all" ? courses : courses.filter((c) => c.category === active);

  const catLabels: Record<string, string> = {
    all: t("courses", "all"),
    programming: t("courses", "programming"),
    design: t("courses", "design"),
    marketing: t("courses", "marketing"),
    data: t("courses", "data"),
    business: t("courses", "business"),
  };

  return (
    <main className="pt-24 pb-20">
      <div className="container mx-auto px-4">
        <ScrollReveal>
          <h1 className="text-4xl md:text-5xl font-black text-center mb-4">
            {t("courses", "title")}
          </h1>
        </ScrollReveal>

        <ScrollReveal delay={0.1}>
          <div className="flex flex-wrap justify-center gap-2 mt-8 mb-12">
            {categories.map((c) => (
              <button
                key={c}
                onClick={() => setActive(c)}
                className={`px-5 py-2 rounded-lg text-sm font-medium transition-all duration-200 active:scale-95 ${
                  active === c
                    ? "gradient-bg text-primary-foreground shadow-lg shadow-primary/20"
                    : "bg-muted text-muted-foreground hover:text-foreground hover:bg-muted/80"
                }`}
              >
                {catLabels[c]}
              </button>
            ))}
          </div>
        </ScrollReveal>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((c, i) => (
            <ScrollReveal key={c.id} delay={i * 0.06}>
              <CourseCard course={c} />
            </ScrollReveal>
          ))}
        </div>
      </div>
    </main>
  );
}

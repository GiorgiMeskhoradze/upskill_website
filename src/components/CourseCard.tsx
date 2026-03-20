import { Link } from "react-router-dom";
import { Clock, BarChart3, Code, Terminal, Palette, TrendingUp, Brush, FolderKanban, Shield } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useI18n } from "@/lib/i18n";
import type { Course } from "@/lib/courses";

const iconMap: Record<string, any> = {
  Code, Terminal, Palette, TrendingUp, BarChart3, Brush, FolderKanban, Shield,
};

export default function CourseCard({ course }: { course: Course }) {
  const { lang, t } = useI18n();
  const Icon = iconMap[course.icon] || Code;

  return (
    <div className="gradient-border group">
      <div className="bg-card rounded-[inherit] p-6 h-full flex flex-col">
        <div className="w-12 h-12 rounded-xl gradient-bg/10 flex items-center justify-center mb-4 bg-primary/10">
          <Icon className="w-6 h-6 text-primary" />
        </div>
        <h3 className="font-bold text-lg text-foreground mb-2 group-hover:text-primary transition-colors">
          {course.name[lang]}
        </h3>
        <p className="text-sm text-muted-foreground mb-4 flex-1 leading-relaxed">
          {course.description[lang]}
        </p>
        <div className="flex items-center gap-4 text-xs text-muted-foreground mb-4">
          <span className="flex items-center gap-1">
            <Clock className="w-3.5 h-3.5" /> {course.duration[lang]}
          </span>
          <span className="flex items-center gap-1">
            <BarChart3 className="w-3.5 h-3.5" /> {course.level[lang]}
          </span>
        </div>
        <div className="flex items-center justify-between">
          <span className="font-bold text-lg gradient-text">₾{course.price}</span>
          <Button variant="gradient" size="sm" asChild>
            <Link to="/enroll">{t("courses", "enroll")}</Link>
          </Button>
        </div>
      </div>
    </div>
  );
}

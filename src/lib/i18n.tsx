import { createContext, useContext, useState, ReactNode } from "react";

type Lang = "ka" | "en";

const translations = {
  nav: {
    home: { ka: "მთავარი", en: "Home" },
    courses: { ka: "კურსები", en: "Courses" },
    about: { ka: "ჩვენ შესახებ", en: "About" },
    contact: { ka: "კონტაქტი", en: "Contact" },
    enroll: { ka: "რეგისტრაცია", en: "Enroll" },
  },
  hero: {
    tagline: {
      ka: "ისწავლე მოთხოვნადი პროფესია მოკლე დროში",
      en: "Learn in-demand professions in a short time",
    },
    subtitle: {
      ka: "შეიძინე ციფრული უნარები საუკეთესო ინსტრუქტორებთან ერთად და დაიწყე კარიერა ტექნოლოგიებში",
      en: "Gain digital skills with top instructors and start your career in tech",
    },
    cta: { ka: "დაიწყე სწავლა", en: "Start Learning" },
    explore: { ka: "კურსების ნახვა", en: "Explore Courses" },
  },
  stats: {
    students: { ka: "სტუდენტი", en: "Students" },
    courses: { ka: "კურსი", en: "Courses" },
    success: { ka: "წარმატების მაჩვენებელი", en: "Success Rate" },
    mentors: { ka: "მენტორი", en: "Mentors" },
  },
  courses: {
    title: { ka: "პოპულარული კურსები", en: "Popular Courses" },
    all: { ka: "ყველა", en: "All" },
    programming: { ka: "პროგრამირება", en: "Programming" },
    design: { ka: "დიზაინი", en: "Design" },
    marketing: { ka: "მარკეტინგი", en: "Marketing" },
    data: { ka: "მონაცემთა მეცნიერება", en: "Data" },
    business: { ka: "ბიზნესი", en: "Business" },
    duration: { ka: "ხანგრძლივობა", en: "Duration" },
    level: { ka: "დონე", en: "Level" },
    enroll: { ka: "ჩაეწერე", en: "Enroll Now" },
    viewAll: { ka: "ყველა კურსის ნახვა", en: "View All Courses" },
  },
  testimonials: {
    title: { ka: "სტუდენტების შეფასებები", en: "Student Testimonials" },
  },
  faq: {
    title: { ka: "ხშირად დასმული კითხვები", en: "Frequently Asked Questions" },
  },
  newsletter: {
    title: { ka: "გამოიწერე სიახლეები", en: "Subscribe to Newsletter" },
    placeholder: { ka: "ელ.ფოსტა", en: "Email address" },
    button: { ka: "გამოწერა", en: "Subscribe" },
  },
  about: {
    title: { ka: "ჩვენ შესახებ", en: "About Us" },
    mission: { ka: "ჩვენი მისია", en: "Our Mission" },
    whyUs: { ka: "რატომ ჩვენ?", en: "Why Choose Us?" },
    team: { ka: "ჩვენი გუნდი", en: "Our Team" },
  },
  contact: {
    title: { ka: "დაგვიკავშირდით", en: "Contact Us" },
    name: { ka: "სახელი", en: "Name" },
    email: { ka: "ელ.ფოსტა", en: "Email" },
    phone: { ka: "ტელეფონი", en: "Phone" },
    message: { ka: "შეტყობინება", en: "Message" },
    send: { ka: "გაგზავნა", en: "Send Message" },
    address: { ka: "მისამართი", en: "Address" },
  },
  enroll: {
    title: { ka: "რეგისტრაცია", en: "Apply Now" },
    selectCourse: { ka: "აირჩიე კურსი", en: "Select a Course" },
    submit: { ka: "გაგზავნა", en: "Submit Application" },
    fullName: { ka: "სრული სახელი", en: "Full Name" },
  },
  footer: {
    rights: { ka: "ყველა უფლება დაცულია", en: "All rights reserved" },
    quickLinks: { ka: "სწრაფი ბმულები", en: "Quick Links" },
    contactInfo: { ka: "საკონტაქტო ინფორმაცია", en: "Contact Info" },
  },
  cookie: {
    message: {
      ka: "ეს საიტი იყენებს Cookie ფაილებს თქვენი გამოცდილების გასაუმჯობესებლად.",
      en: "This website uses cookies to improve your experience.",
    },
    accept: { ka: "თანხმობა", en: "Accept" },
    decline: { ka: "უარყოფა", en: "Decline" },
  },
} as const;

type Translations = typeof translations;
type NestedKeys<T> = T extends Record<string, infer V>
  ? V extends Record<string, { ka: string; en: string }>
    ? never
    : never
  : never;

interface I18nContextType {
  lang: Lang;
  setLang: (l: Lang) => void;
  t: (section: keyof Translations, key: string) => string;
}

const I18nContext = createContext<I18nContextType | null>(null);

export function I18nProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>("ka");

  const t = (section: keyof Translations, key: string): string => {
    const s = translations[section] as any;
    return s?.[key]?.[lang] ?? key;
  };

  return (
    <I18nContext.Provider value={{ lang, setLang, t }}>
      {children}
    </I18nContext.Provider>
  );
}

export function useI18n() {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error("useI18n must be used within I18nProvider");
  return ctx;
}

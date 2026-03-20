export interface Course {
  id: string;
  name: { ka: string; en: string };
  category: string;
  duration: { ka: string; en: string };
  level: { ka: string; en: string };
  price: number;
  description: { ka: string; en: string };
  icon: string;
}

export const courses: Course[] = [
  {
    id: "web-dev",
    name: { ka: "ვებ დეველოპმენტი", en: "Web Development" },
    category: "programming",
    duration: { ka: "4 თვე", en: "4 months" },
    level: { ka: "დამწყები", en: "Beginner" },
    price: 1200,
    description: {
      ka: "ისწავლე HTML, CSS, JavaScript და React — შექმენი თანამედროვე ვებ აპლიკაციები.",
      en: "Learn HTML, CSS, JavaScript and React — build modern web applications.",
    },
    icon: "Code",
  },
  {
    id: "python",
    name: { ka: "Python პროგრამირება", en: "Python Programming" },
    category: "programming",
    duration: { ka: "3 თვე", en: "3 months" },
    level: { ka: "დამწყები", en: "Beginner" },
    price: 950,
    description: {
      ka: "დაეუფლე Python-ს ნულიდან, ავტომატიზაცია და მონაცემთა ანალიზი.",
      en: "Master Python from scratch, automation and data analysis.",
    },
    icon: "Terminal",
  },
  {
    id: "ui-ux",
    name: { ka: "UI/UX დიზაინი", en: "UI/UX Design" },
    category: "design",
    duration: { ka: "3 თვე", en: "3 months" },
    level: { ka: "დამწყები", en: "Beginner" },
    price: 850,
    description: {
      ka: "ისწავლე მომხმარებლის ინტერფეისის და გამოცდილების დიზაინი Figma-ში.",
      en: "Learn user interface and experience design in Figma.",
    },
    icon: "Palette",
  },
  {
    id: "digital-marketing",
    name: { ka: "ციფრული მარკეტინგი", en: "Digital Marketing" },
    category: "marketing",
    duration: { ka: "2 თვე", en: "2 months" },
    level: { ka: "დამწყები", en: "Beginner" },
    price: 700,
    description: {
      ka: "SEO, SMM, Google Ads, Facebook Ads — ყველაფერი ონლაინ მარკეტინგისთვის.",
      en: "SEO, SMM, Google Ads, Facebook Ads — everything for online marketing.",
    },
    icon: "TrendingUp",
  },
  {
    id: "data-analytics",
    name: { ka: "მონაცემთა ანალიტიკა", en: "Data Analytics" },
    category: "data",
    duration: { ka: "4 თვე", en: "4 months" },
    level: { ka: "საშუალო", en: "Intermediate" },
    price: 1400,
    description: {
      ka: "SQL, Excel, Power BI, Python — გახდი მონაცემთა ანალიტიკოსი.",
      en: "SQL, Excel, Power BI, Python — become a data analyst.",
    },
    icon: "BarChart3",
  },
  {
    id: "graphic-design",
    name: { ka: "გრაფიკული დიზაინი", en: "Graphic Design" },
    category: "design",
    duration: { ka: "3 თვე", en: "3 months" },
    level: { ka: "დამწყები", en: "Beginner" },
    price: 800,
    description: {
      ka: "Adobe Photoshop, Illustrator — შექმენი პროფესიონალური ვიზუალები.",
      en: "Adobe Photoshop, Illustrator — create professional visuals.",
    },
    icon: "Brush",
  },
  {
    id: "project-management",
    name: { ka: "პროექტის მენეჯმენტი", en: "Project Management" },
    category: "business",
    duration: { ka: "2 თვე", en: "2 months" },
    level: { ka: "საშუალო", en: "Intermediate" },
    price: 650,
    description: {
      ka: "Agile, Scrum, Kanban — ისწავლე პროექტების ეფექტიანი მართვა.",
      en: "Agile, Scrum, Kanban — learn effective project management.",
    },
    icon: "FolderKanban",
  },
  {
    id: "cyber-security",
    name: { ka: "კიბერუსაფრთხოება", en: "Cyber Security" },
    category: "programming",
    duration: { ka: "5 თვე", en: "5 months" },
    level: { ka: "საშუალო", en: "Intermediate" },
    price: 1600,
    description: {
      ka: "ქსელური უსაფრთხოება, ეთიკური ჰაკინგი, მონაცემთა დაცვა.",
      en: "Network security, ethical hacking, data protection.",
    },
    icon: "Shield",
  },
];

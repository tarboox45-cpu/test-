import type { Content, Language } from "./types"

export const content: Record<Language, Content> = {
  ar: {
    nav: {
      home: "الرئيسية",
      courses: "الدورات",
      features: "المميزات",
      teachers: "المعلمون",
      pricing: "الأسعار",
      contact: "اتصل بنا",
      login: "تسجيل الدخول",
      signup: "حساب جديد",
      dashboard: "لوحة التحكم",
      myCourses: "كورساتي",
      schedule: "جدول الحصص",
      exams: "الاختبارات",
      support: "الدعم الفني",
      settings: "الإعدادات",
    },
    hero: {
      title: "منصّة تراث التعليمية... تعلّم بذكاء، في أي وقت ومن أي مكان",
      subtitle: "اكتشف عالماً جديداً من المعرفة مع نخبة من أفضل المعلمين، ومحتوى تفاعلي يضمن لك التفوق.",
      ctaPrimary: "ابدأ الآن",
      ctaSecondary: "المميزات",
    },
    features: {
      title: "لماذا تختار منصة تراث؟",
      items: [
        { title: "دروس تفاعلية", desc: "شرح مبسط وشيق مع أدوات تفاعلية حديثة." },
        { title: "محتوى شامل", desc: "مكتبة ضخمة من الفيديوهات والملخصات." },
        { title: "بنك أسئلة", desc: "آلاف الأسئلة للتدريب واختبار مستواك." },
        { title: "تقارير أداء", desc: "تابع تقدمك الأكاديمي بإحصائيات دقيقة." },
      ],
    },
    stats: {
      students: "طالب نشط",
      courses: "دورة تدريبية",
      teachers: "معلم خبير",
      satisfaction: "نسبة رضا",
    },
    courses: {
      title: "أحدث الكورسات المضافة",
      currency: "ج.م",
      subscribe: "اشترك الآن",
      grade: "الصف",
      hours: "ساعة",
    },
    teachers: {
      title: "نخبة من المعلمين",
      studentsLabel: "طالب",
    },
    testimonials: {
      title: "ماذا يقول طلابنا؟",
    },
    parents: {
      title: "ولي الأمر شريك في النجاح",
      desc: "يمكنك الآن متابعة أداء أبنائك لحظة بلحظة، والاطلاع على درجاتهم وحضورهم من خلال حساب ولي الأمر.",
      cta: "سجّل كولي أمر",
    },
    footer: {
      rights: "جميع الحقوق محفوظة © 2025 منصة تراث التعليمية",
    },
  },
  en: {
    nav: {
      home: "Home",
      courses: "Courses",
      features: "Features",
      teachers: "Teachers",
      pricing: "Pricing",
      contact: "Contact",
      login: "Login",
      signup: "Sign Up",
      dashboard: "Dashboard",
      myCourses: "My Courses",
      schedule: "Schedule",
      exams: "Exams",
      support: "Support",
      settings: "Settings",
    },
    hero: {
      title: "Toras Educational Platform... Learn Smart, Anytime, Anywhere",
      subtitle:
        "Discover a new world of knowledge with elite teachers and interactive content ensuring your excellence.",
      ctaPrimary: "Start Now",
      ctaSecondary: "Features",
    },
    features: {
      title: "Why Choose Toras?",
      items: [
        { title: "Interactive Lessons", desc: "Simplified explanations with modern interactive tools." },
        { title: "Comprehensive Content", desc: "Huge library of videos and summaries." },
        { title: "Question Bank", desc: "Thousands of questions to practice and test your level." },
        { title: "Performance Reports", desc: "Track your academic progress with accurate statistics." },
      ],
    },
    stats: {
      students: "Active Students",
      courses: "Training Courses",
      teachers: "Expert Teachers",
      satisfaction: "Satisfaction Rate",
    },
    courses: {
      title: "Latest Courses",
      currency: "EGP",
      subscribe: "Subscribe Now",
      grade: "Grade",
      hours: "Hours",
    },
    teachers: {
      title: "Elite Teachers",
      studentsLabel: "Students",
    },
    testimonials: {
      title: "What Our Students Say",
    },
    parents: {
      title: "Parents are Partners in Success",
      desc: "You can now monitor your children's performance instantly, checking their grades and attendance through the parent account.",
      cta: "Register as Parent",
    },
    footer: {
      rights: "All Rights Reserved © 2025 Toras Educational",
    },
  },
}

export type Language = "ar" | "en"

export interface Content {
  nav: {
    home: string
    courses: string
    features: string
    teachers: string
    pricing: string
    contact: string
    login: string
    signup: string
    dashboard: string
    myCourses: string
    schedule: string
    exams: string
    support: string
    settings: string
  }
  hero: {
    title: string
    subtitle: string
    ctaPrimary: string
    ctaSecondary: string
  }
  features: {
    title: string
    items: {
      title: string
      desc: string
    }[]
  }
  stats: {
    students: string
    courses: string
    teachers: string
    satisfaction: string
  }
  courses: {
    title: string
    currency: string
    subscribe: string
    grade: string
    hours: string
  }
  teachers: {
    title: string
    studentsLabel: string
  }
  testimonials: {
    title: string
  }
  parents: {
    title: string
    desc: string
    cta: string
  }
  footer: {
    rights: string
  }
}

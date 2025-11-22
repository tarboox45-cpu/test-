"use client"

import { useState, useEffect } from "react"
import Image from "next/image"
import { motion, AnimatePresence } from "framer-motion"
import {
  Moon,
  Sun,
  Globe,
  Menu,
  X,
  User,
  BookOpen,
  Calendar,
  FileQuestion,
  Settings,
  HelpCircle,
  PlayCircle,
  CheckCircle,
  Star,
  Users,
  Smartphone,
  LayoutDashboard,
} from "lucide-react"
import { useTheme } from "next-themes"
import { content } from "@/lib/data"
import type { Language } from "@/lib/types"

// Animation Variants
const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
}

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
}

export default function TorasEducational() {
  const [lang, setLang] = useState<Language>("ar")
  const { theme, setTheme } = useTheme()
  const [isSidebarOpen, setIsSidebarOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const t = content[lang]

  // Handle Language Switch
  const toggleLang = () => {
    const newLang = lang === "ar" ? "en" : "ar"
    setLang(newLang)
    document.documentElement.dir = newLang === "ar" ? "rtl" : "ltr"
    document.documentElement.lang = newLang
  }

  if (!mounted) return null

  return (
    <div className="min-h-screen flex flex-col relative overflow-hidden">
      {/* ==================== HEADER ==================== */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled ? "glass-nav py-2 shadow-md" : "bg-transparent py-4"
        }`}
      >
        <div className="container mx-auto px-4 flex items-center justify-between">
          {/* Logo & Mobile Menu Trigger */}
          <div className="flex items-center gap-4">
            <button
              onClick={() => setIsSidebarOpen(true)}
              className="lg:hidden p-2 rounded-full hover:bg-black/5 dark:hover:bg-white/10 transition-colors"
            >
              <Menu className="w-6 h-6 text-primary" />
            </button>

            <div className="flex items-center gap-2">
              {/* Logo Image */}
              <div className="w-10 h-10 relative rounded-lg overflow-hidden bg-primary/10 border border-primary/20 flex-shrink-0">
                <Image src="https://b.top4top.io/p_3613rm8tv0.png" alt="Toras Logo" fill className="object-cover" />
              </div>
              <div className="hidden sm:block">
                <h1 className="text-lg font-bold text-foreground leading-tight">Toras Educational</h1>
                <p className="text-xs text-muted-foreground">تراث التعليمية</p>
              </div>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-8">
            {[
              { name: t.nav.home, href: "#hero" },
              { name: t.nav.courses, href: "#courses" },
              { name: t.nav.features, href: "#features" },
              { name: t.nav.teachers, href: "#teachers" },
            ].map((item, idx) => (
              <a
                key={idx}
                href={item.href}
                className="text-sm font-medium hover:text-primary transition-colors relative group"
              >
                {item.name}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all group-hover:w-full"></span>
              </a>
            ))}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-3">
            {/* Language Toggle */}
            <button
              onClick={toggleLang}
              className="flex items-center gap-1 px-3 py-1.5 rounded-full glass border border-white/20 text-xs font-bold hover:bg-primary/10 transition-all"
            >
              <Globe className="w-3.5 h-3.5" />
              <span>{lang === "ar" ? "EN" : "عربي"}</span>
            </button>

            {/* Theme Toggle */}
            <button
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              className="p-2 rounded-full glass hover:bg-primary/10 transition-all text-foreground relative"
            >
              <Sun className="h-5 w-5 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
              <Moon className="absolute top-2 right-2 h-5 w-5 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
              <span className="sr-only">Toggle theme</span>
            </button>

            {/* Auth Buttons */}
            <div className="hidden sm:flex items-center gap-2">
              <button className="px-4 py-2 text-sm font-semibold text-primary hover:bg-primary/5 rounded-lg transition-colors">
                {t.nav.login}
              </button>
              <button className="px-4 py-2 text-sm font-bold text-white bg-gradient-to-r from-primary to-secondary rounded-lg shadow-lg shadow-primary/20 hover:shadow-primary/40 hover:-translate-y-0.5 transition-all">
                {t.nav.signup}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* ==================== SIDEBAR (Desktop & Mobile) ==================== */}
      {/* Desktop Sidebar - Quick Access Floating on side */}
      <aside
        className={`hidden lg:flex flex-col fixed top-24 ${lang === "ar" ? "right-6" : "left-6"} bottom-6 w-20 glass rounded-2xl z-40 items-center py-6 gap-6 shadow-2xl transition-all duration-500`}
      >
        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-accent p-[2px]">
          <div className="w-full h-full rounded-full bg-white dark:bg-slate-900 overflow-hidden relative">
            <Image src="/placeholder-user.jpg" alt="User" fill className="object-cover" />
          </div>
        </div>

        <div className="flex flex-col gap-4 w-full px-2">
          {[
            { icon: LayoutDashboard, label: t.nav.dashboard },
            { icon: BookOpen, label: t.nav.myCourses },
            { icon: Calendar, label: t.nav.schedule },
            { icon: FileQuestion, label: t.nav.exams },
          ].map((item, idx) => (
            <div key={idx} className="group relative flex justify-center cursor-pointer">
              <div className="p-3 rounded-xl hover:bg-primary/10 text-muted-foreground hover:text-primary transition-all">
                <item.icon className="w-6 h-6" />
              </div>
              {/* Tooltip */}
              <span
                className={`absolute top-1/2 -translate-y-1/2 ${lang === "ar" ? "right-16" : "left-16"} bg-foreground text-background text-xs py-1 px-2 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none`}
              >
                {item.label}
              </span>
            </div>
          ))}
        </div>

        <div className="mt-auto flex flex-col gap-4">
          <button className="p-3 rounded-xl hover:bg-accent/10 text-muted-foreground hover:text-accent transition-colors">
            <HelpCircle className="w-6 h-6" />
          </button>
          <button className="p-3 rounded-xl hover:bg-primary/10 text-muted-foreground hover:text-primary transition-colors">
            <Settings className="w-6 h-6" />
          </button>
        </div>
      </aside>

      {/* Mobile Sidebar (Drawer) */}
      <AnimatePresence>
        {isSidebarOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsSidebarOpen(false)}
              className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 lg:hidden"
            />
            <motion.aside
              initial={{ x: lang === "ar" ? "100%" : "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: lang === "ar" ? "100%" : "-100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className={`fixed top-0 bottom-0 ${lang === "ar" ? "right-0" : "left-0"} w-4/5 max-w-sm glass z-50 p-6 flex flex-col`}
            >
              <div className="flex items-center justify-between mb-8">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 bg-primary/20 rounded-lg flex items-center justify-center text-primary font-bold">
                    T
                  </div>
                  <span className="font-bold text-xl">Toras</span>
                </div>
                <button onClick={() => setIsSidebarOpen(false)} className="p-2 hover:bg-black/5 rounded-full">
                  <X className="w-6 h-6" />
                </button>
              </div>

              <div className="flex flex-col gap-2">
                {[t.nav.home, t.nav.courses, t.nav.features, t.nav.teachers, t.nav.pricing].map((item, i) => (
                  <a
                    key={i}
                    href="#"
                    onClick={() => setIsSidebarOpen(false)}
                    className="p-3 rounded-lg hover:bg-primary/10 font-medium text-lg transition-colors"
                  >
                    {item}
                  </a>
                ))}
              </div>

              <div className="mt-8 pt-8 border-t border-gray-200 dark:border-gray-700">
                <h4 className="text-xs font-bold text-muted-foreground uppercase mb-4">{t.nav.dashboard}</h4>
                <div className="grid grid-cols-2 gap-4">
                  <div className="glass-card p-3 rounded-xl flex flex-col items-center gap-2 text-center">
                    <BookOpen className="w-6 h-6 text-primary" />
                    <span className="text-xs font-medium">{t.nav.myCourses}</span>
                  </div>
                  <div className="glass-card p-3 rounded-xl flex flex-col items-center gap-2 text-center">
                    <Calendar className="w-6 h-6 text-secondary" />
                    <span className="text-xs font-medium">{t.nav.schedule}</span>
                  </div>
                </div>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* ==================== MAIN CONTENT ==================== */}
      <main className={`flex-1 ${lang === "ar" ? "lg:mr-28" : "lg:ml-28"} transition-all duration-300`}>
        {/* --- HERO SECTION --- */}
        <section id="hero" className="relative min-h-screen flex items-center py-20 px-4 overflow-hidden">
          {/* Decorative background blobs */}
          <div className="absolute top-20 left-10 w-72 h-72 bg-primary/20 rounded-full blur-3xl -z-10 animate-pulse" />
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-secondary/20 rounded-full blur-3xl -z-10 animate-pulse delay-1000" />

          <div className="container mx-auto grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeInUp}
              className="glass p-8 md:p-12 rounded-3xl border-t border-white/60 relative z-10"
            >
              <span className="inline-block px-3 py-1 rounded-full bg-accent/10 text-accent font-bold text-sm mb-4 border border-accent/20">
                🚀 {lang === "ar" ? "مستقبل التعليم" : "Future of Education"}
              </span>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-black leading-tight mb-6 text-transparent bg-clip-text bg-gradient-to-br from-primary to-blue-700">
                {t.hero.title}
              </h1>
              <p className="text-lg text-muted-foreground mb-8 leading-relaxed">{t.hero.subtitle}</p>
              <div className="flex flex-col sm:flex-row gap-4">
                <button className="px-8 py-4 rounded-xl bg-primary text-white font-bold text-lg shadow-lg shadow-primary/30 hover:shadow-primary/50 hover:-translate-y-1 transition-all flex items-center justify-center gap-2">
                  {t.hero.ctaPrimary}
                  <PlayCircle className={`w-5 h-5 ${lang === "ar" ? "rotate-180" : ""}`} />
                </button>
                <button className="px-8 py-4 rounded-xl glass-card hover:bg-white/60 dark:hover:bg-white/10 font-bold text-lg transition-all">
                  {t.hero.ctaSecondary}
                </button>
              </div>

              {/* Mini Stats in Hero */}
              <div className="mt-10 flex items-center gap-6 pt-6 border-t border-gray-200/30 dark:border-white/10">
                <div className="flex -space-x-3 space-x-reverse">
                  {[1, 2, 3, 4].map((i) => (
                    <div
                      key={i}
                      className="w-10 h-10 rounded-full border-2 border-white dark:border-slate-900 overflow-hidden bg-gray-200"
                    >
                      <Image src={`/placeholder-user.jpg`} alt="Student" width={40} height={40} />
                    </div>
                  ))}
                </div>
                <div>
                  <p className="font-bold text-lg">+10k</p>
                  <p className="text-xs text-muted-foreground">{t.stats.students}</p>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
              className="relative h-[500px] w-full hidden lg:block"
            >
              {/* Floating Elements Illustration */}
              <div className="absolute inset-0 glass rounded-[3rem] overflow-hidden shadow-2xl transform rotate-3 hover:rotate-0 transition-transform duration-700">
                <Image
                  src="/placeholder-hero.jpg"
                  alt="Online Learning"
                  fill
                  className="object-cover opacity-90 hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-8">
                  <div className="bg-white/90 dark:bg-slate-900/90 backdrop-blur p-4 rounded-xl flex items-center gap-4 shadow-lg w-full max-w-xs">
                    <div className="p-3 bg-green-100 text-green-600 rounded-lg">
                      <CheckCircle className="w-6 h-6" />
                    </div>
                    <div>
                      <h5 className="font-bold text-sm">{lang === "ar" ? "تم إكمال الكورس" : "Course Completed"}</h5>
                      <p className="text-xs text-muted-foreground">Physics - Grade 12</p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* --- FEATURES SECTION --- */}
        <section id="features" className="py-20 px-4">
          <div className="container mx-auto">
            <div className="text-center max-w-2xl mx-auto mb-16">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">{t.features.title}</h2>
              <div className="w-20 h-1.5 bg-accent mx-auto rounded-full"></div>
            </div>

            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="grid md:grid-cols-2 lg:grid-cols-4 gap-6"
            >
              {[
                { icon: Smartphone, color: "text-blue-500", bg: "bg-blue-500/10" },
                { icon: PlayCircle, color: "text-red-500", bg: "bg-red-500/10" },
                { icon: FileQuestion, color: "text-purple-500", bg: "bg-purple-500/10" },
                { icon: LayoutDashboard, color: "text-green-500", bg: "bg-green-500/10" },
              ].map((feature, idx) => (
                <motion.div
                  key={idx}
                  variants={fadeInUp}
                  className="glass-card p-6 rounded-2xl flex flex-col items-center text-center group"
                >
                  <div
                    className={`w-16 h-16 rounded-2xl ${feature.bg} ${feature.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}
                  >
                    <feature.icon className="w-8 h-8" />
                  </div>
                  <h3 className="text-xl font-bold mb-3">{t.features.items[idx].title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{t.features.items[idx].desc}</p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* --- STATS SECTION --- */}
        <section className="py-10 container mx-auto px-4">
          <div className="glass rounded-3xl p-10 grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { num: "15K+", label: t.stats.students },
              { num: "120+", label: t.stats.courses },
              { num: "50+", label: t.stats.teachers },
              { num: "99%", label: t.stats.satisfaction },
            ].map((stat, idx) => (
              <div key={idx} className="text-center">
                <h3 className="text-3xl md:text-4xl font-black text-primary mb-2">{stat.num}</h3>
                <p className="text-sm font-medium text-muted-foreground">{stat.label}</p>
              </div>
            ))}
          </div>
        </section>

        {/* --- COURSES SLIDER --- */}
        <section id="courses" className="py-20 px-4">
          <div className="container mx-auto">
            <div className="flex items-center justify-between mb-12">
              <h2 className="text-3xl font-bold">{t.courses.title}</h2>
              <a href="#" className="text-primary font-bold hover:underline flex items-center gap-1">
                {lang === "ar" ? "عرض الكل" : "View All"}
                <span className="text-lg">&rarr;</span>
              </a>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[1, 2, 3].map((item) => (
                <div key={item} className="glass-card rounded-2xl overflow-hidden group flex flex-col">
                  <div className="relative h-48 w-full overflow-hidden">
                    <Image
                      src={`/placeholder-course-${item}.jpg`}
                      alt="Course"
                      fill
                      className="object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute top-3 right-3 bg-white/90 dark:bg-black/80 backdrop-blur px-2 py-1 rounded text-xs font-bold text-primary">
                      {t.courses.grade} 12
                    </div>
                  </div>
                  <div className="p-5 flex-1 flex flex-col">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs text-muted-foreground flex items-center gap-1">
                        <User className="w-3 h-3" /> Mr. Ahmed
                      </span>
                      <div className="flex items-center gap-1 text-amber-400 text-xs">
                        <Star className="w-3 h-3 fill-current" /> 4.9
                      </div>
                    </div>
                    <h3 className="font-bold text-lg mb-3 line-clamp-2">
                      {lang === "ar"
                        ? "المراجعة النهائية في الفيزياء للثانوية العامة"
                        : "Final Revision in Physics for High School"}
                    </h3>
                    <div className="mt-auto flex items-center justify-between pt-4 border-t border-gray-100 dark:border-white/5">
                      <div className="flex flex-col">
                        <span className="text-xs text-muted-foreground line-through">500 {t.courses.currency}</span>
                        <span className="text-xl font-bold text-primary">
                          250 <span className="text-xs">{t.courses.currency}</span>
                        </span>
                      </div>
                      <button className="px-4 py-2 bg-primary text-white rounded-lg text-sm font-bold hover:bg-primary/90 transition-colors">
                        {t.courses.subscribe}
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* --- TEACHERS --- */}
        <section id="teachers" className="py-20 px-4 bg-primary/5">
          <div className="container mx-auto">
            <h2 className="text-3xl font-bold text-center mb-16">{t.teachers.title}</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[1, 2, 3, 4].map((item) => (
                <div
                  key={item}
                  className="glass-card p-4 rounded-2xl text-center hover:bg-white dark:hover:bg-slate-800 transition-colors"
                >
                  <div className="w-24 h-24 mx-auto rounded-full p-1 border-2 border-dashed border-primary mb-4">
                    <div className="w-full h-full rounded-full overflow-hidden relative bg-gray-200">
                      <Image src={`/placeholder-user.jpg`} alt="Teacher" fill className="object-cover" />
                    </div>
                  </div>
                  <h4 className="font-bold text-lg">Mr. Mohamed</h4>
                  <p className="text-sm text-primary font-medium mb-2">Math Expert</p>
                  <div className="flex items-center justify-center gap-4 text-xs text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <Users className="w-3 h-3" /> 1200 {t.teachers.studentsLabel}
                    </span>
                    <span className="flex items-center gap-1">
                      <Star className="w-3 h-3 text-amber-400 fill-current" /> 4.9
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* --- PARENTS SECTION --- */}
        <section className="py-20 px-4">
          <div className="container mx-auto">
            <div className="glass rounded-3xl overflow-hidden grid md:grid-cols-2">
              <div className="p-10 md:p-16 flex flex-col justify-center">
                <h2 className="text-3xl font-bold mb-6">{t.parents.title}</h2>
                <p className="text-lg text-muted-foreground mb-8 leading-relaxed">{t.parents.desc}</p>
                <button className="self-start px-6 py-3 rounded-xl border-2 border-primary text-primary font-bold hover:bg-primary hover:text-white transition-all">
                  {t.parents.cta}
                </button>
              </div>
              <div className="bg-accent/10 relative h-64 md:h-auto">
                <Image src="/placeholder-parents.jpg" alt="Parents" fill className="object-cover opacity-80" />
              </div>
            </div>
          </div>
        </section>

        {/* --- APP DOWNLOAD --- */}
        <section className="py-16 text-center container mx-auto px-4">
          <h2 className="text-2xl font-bold mb-8">{lang === "ar" ? "حمل التطبيق الآن" : "Download the App Now"}</h2>
          <div className="flex justify-center gap-4 flex-wrap">
            <button className="flex items-center gap-3 bg-black text-white px-6 py-3 rounded-xl hover:scale-105 transition-transform">
              <Smartphone className="w-8 h-8" />
              <div className="text-left">
                <div className="text-[10px] uppercase opacity-70">Download on the</div>
                <div className="text-sm font-bold">App Store</div>
              </div>
            </button>
            <button className="flex items-center gap-3 bg-black text-white px-6 py-3 rounded-xl hover:scale-105 transition-transform">
              <PlayCircle className="w-8 h-8" />
              <div className="text-left">
                <div className="text-[10px] uppercase opacity-70">Get it on</div>
                <div className="text-sm font-bold">Google Play</div>
              </div>
            </button>
          </div>
        </section>

        {/* --- FOOTER --- */}
        <footer className="bg-slate-900 text-slate-200 pt-16 pb-8 px-4">
          <div className="container mx-auto grid md:grid-cols-4 gap-10 mb-12">
            <div className="col-span-1 md:col-span-2">
              <div className="flex items-center gap-2 mb-6">
                <div className="w-10 h-10 rounded bg-primary/20 flex items-center justify-center text-primary font-bold text-xl">
                  T
                </div>
                <h3 className="font-bold text-xl text-white">Toras Educational</h3>
              </div>
              <p className="text-slate-400 max-w-md leading-relaxed mb-6">{t.hero.subtitle}</p>
            </div>

            <div>
              <h4 className="font-bold text-white mb-6">{t.nav.courses}</h4>
              <ul className="space-y-3 text-sm text-slate-400">
                <li>
                  <a href="#" className="hover:text-primary transition-colors">
                    General Science
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-primary transition-colors">
                    Mathematics
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-primary transition-colors">
                    Languages
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-primary transition-colors">
                    Programming
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold text-white mb-6">{t.nav.contact}</h4>
              <ul className="space-y-3 text-sm text-slate-400">
                <li>support@toras.edu</li>
                <li>+20 123 456 7890</li>
                <li className="flex gap-4 pt-2">
                  {/* Social Icons Placeholder */}
                  <div className="w-8 h-8 rounded bg-white/10 hover:bg-primary transition-colors cursor-pointer"></div>
                  <div className="w-8 h-8 rounded bg-white/10 hover:bg-primary transition-colors cursor-pointer"></div>
                  <div className="w-8 h-8 rounded bg-white/10 hover:bg-primary transition-colors cursor-pointer"></div>
                </li>
              </ul>
            </div>
          </div>
          <div className="border-t border-slate-800 pt-8 text-center text-sm text-slate-500">{t.footer.rights}</div>
        </footer>
      </main>
    </div>
  )
}

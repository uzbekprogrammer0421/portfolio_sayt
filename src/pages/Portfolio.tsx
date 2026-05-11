import { useEffect, useState } from "react"
import { DATA } from "../data/portfolioData"
import useScrollSpy from "../hooks/useScrollSpy"
import SectionHeader from "../components/SectionHeader"
import SkillBar from "../components/SkillBar"
import ProjectCard from "../components/ProjectsCard"
import ContactForm from "../components/ContactForm"

const NAV_ITEMS = ["Haqida", "Ko'nikmalar", "Tajriba", "Loyihalar", "Ta'lim"]
const NAV_IDS   = ["haqida", "konikma", "tajriba", "loyihalar", "talim"]

export default function Portfolio() {
  const activeSection = useScrollSpy()
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 40)
    window.addEventListener("scroll", h, { passive: true })
    return () => window.removeEventListener("scroll", h)
  }, [])

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <>
      {/* ── NAV ── */}
      <nav
        className={`fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-8 h-[70px] transition-all duration-300 ${
          scrolled
            ? "bg-[#050b14]/90 backdrop-blur-md border-b border-slate-800"
            : "bg-transparent"
        }`}
      >
        <span className="font-syne font-extrabold text-lg text-white tracking-tight">
          AA<span className="text-teal-400">.</span>
        </span>

        <div className="hidden md:flex gap-8">
          {NAV_ITEMS.map((item, i) => (
            <button
              key={item}
              onClick={() => scrollTo(NAV_IDS[i])}
              className={`font-syne font-semibold text-sm tracking-wide transition-colors cursor-pointer bg-transparent border-none ${
                activeSection === i ? "text-teal-400" : "text-slate-500 hover:text-teal-400"
              }`}
            >
              {item}
            </button>
          ))}
        </div>

        <button
          onClick={() => scrollTo("aloqa")}
          className="btn-primary"
        >
          Bog'lanish
        </button>
      </nav>

      {/* ── HERO ── */}
      <section
        id="haqida"
        className="relative min-h-screen flex items-center overflow-hidden px-6 pt-[70px]"
      >
        {/* bg decorations */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_60%_at_70%_50%,#00d4aa08,transparent)]" />
        <div className="absolute top-[10%] right-[8%] w-[400px] h-[400px] rounded-full border border-slate-800 animate-[spin_40s_linear_infinite]" />
        <div className="absolute top-[15%] right-[12%] w-[280px] h-[280px] rounded-full border border-sky-500/10 animate-[spin_25s_linear_infinite_reverse]" />

        <div className="max-w-6xl mx-auto w-full grid md:grid-cols-2 items-center gap-16">
          {/* left */}
          <div className="animate-fadeUp">
            {/* badge */}
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-400/10 border border-teal-400/20 mb-6">
              <span className="w-2 h-2 rounded-full bg-teal-400 animate-pulse" />
              <span className="font-mono text-[11px] text-teal-400 tracking-widest">ISHGA TAYYOR</span>
            </div>

            <h1 className="font-syne font-extrabold text-5xl text-white leading-tight tracking-tight mb-4">
              {DATA.name}
            </h1>
            <h2 className="font-mono text-lg text-teal-400 font-normal mb-5">
              {"{" + DATA.role + "}"}
            </h2>
            <p className="text-slate-500 text-lg leading-relaxed max-w-md mb-10">
              {DATA.tagline}
            </p>

            <div className="flex gap-4 flex-wrap mb-10">
              <button onClick={() => scrollTo("loyihalar")} className="btn-primary">
                Loyihalarni ko'rish
              </button>
              <button onClick={() => scrollTo("aloqa")} className="btn-outline">
                Aloqa
              </button>
            </div>

            <div className="flex gap-8">
              {[
                { label: "1+", sub: "Yil o'rganish" },
                { label: "5+", sub: "Loyihalar" },
                { label: "∞", sub: "Ishtiyoq" },
              ].map((s) => (
                <div key={s.sub}>
                  <div className="font-syne font-extrabold text-3xl text-white">{s.label}</div>
                  <div className="text-xs text-slate-500 mt-0.5">{s.sub}</div>
                </div>
              ))}
            </div>
          </div>

          {/* right — avatar */}
          <div className="flex justify-center animate-[float_6s_ease-in-out_infinite]">
            <div className="relative w-80 h-80">
              <div className="absolute inset-0 rounded-full bg-gradient-to-br from-teal-400/20 to-sky-500/20 border border-teal-400/10" />
              <div className="absolute inset-5 rounded-full bg-gradient-to-br from-slate-900 to-[#090f1a] flex flex-col items-center justify-center overflow-hidden">
                <div className="text-8xl leading-none">👨‍💻</div>
                <div className="font-syne font-extrabold text-white text-lg mt-2">
                  {DATA.name.split(" ")[0]}
                </div>
                <div className="font-mono text-teal-400 text-xs">Frontend Dev</div>
              </div>
              {/* floating badges */}
              {[
                { label: "React", style: "left-[-20px] top-[40px]", color: "#61dafb" },
                { label: "TypeScript", style: "right-[-30px] top-[60px]", color: "#3178c6" },
                { label: "Next.js", style: "left-[30px] bottom-[20px]", color: "#ffffff" },
              ].map((b) => (
                <div
                  key={b.label}
                  style={{ color: b.color, borderColor: `${b.color}44` }}
                  className={`absolute ${b.style} bg-slate-900 border rounded-lg px-3 py-1.5 font-mono text-[11px] font-semibold`}
                >
                  {b.label}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── ABOUT ── */}
      <section className="py-24 px-6 bg-[#070d18]">
        <div className="max-w-3xl mx-auto">
          <SectionHeader label="HAQIMDA" title="Kim men?" />
          <p className="text-slate-400 text-base leading-8 whitespace-pre-line">{DATA.about}</p>
          <div className="flex flex-wrap gap-6 mt-8">
            {[
              { icon: "📧", val: DATA.email },
              { icon: "📱", val: DATA.phone },
              { icon: "📍", val: "Toshkent, O'zbekiston" },
            ].map((c) => (
              <div key={c.val} className="flex items-center gap-2 text-slate-500 text-sm">
                <span>{c.icon}</span>
                <span>{c.val}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SKILLS ── */}
      <section id="konikma" className="py-24 px-6">
        <div className="max-w-3xl mx-auto">
          <SectionHeader label="KO'NIKMALAR" title="Nima bilan ishlayman?" />
          <div className="grid md:grid-cols-2 gap-x-12">
            {DATA.skills.map((s, i) => (
              <SkillBar key={s.name} name={s.name} level={s.level} delay={i * 100} />
            ))}
          </div>
        </div>
      </section>

      {/* ── EXPERIENCE ── */}
      <section id="tajriba" className="py-24 px-6 bg-[#070d18]">
        <div className="max-w-3xl mx-auto">
          <SectionHeader label="TAJRIBA" title="Ish tarixi" />
          {DATA.experience.length === 0 ? (
            <div className="p-10 bg-slate-900 border border-dashed border-slate-800 rounded-2xl text-center">
              <div className="text-5xl mb-4">🚀</div>
              <p className="font-syne font-semibold text-slate-500">Ish tarixi mavjud emas</p>
              <p className="text-slate-600 text-sm mt-1">
                Hozircha o'qish va o'z loyihalarim ustida ishlayapman
              </p>
            </div>
          ) : (
            <div className="relative">
              <div className="absolute left-[11px] top-0 bottom-0 w-0.5 bg-gradient-to-b from-teal-400 via-sky-500 to-violet-500" />
              {DATA.experience.map((ex, i) => (
                <div key={i} className="flex gap-8 mb-10">
                  <div className="shrink-0 w-6 h-6 rounded-full bg-[#050b14] border-2 border-teal-400 mt-0.5" />
                  <div>
                    <div className="font-mono text-xs text-teal-400 mb-1">{ex.period}</div>
                    <h3 className="font-syne font-bold text-lg text-slate-100 mb-0.5">{ex.role}</h3>
                    <div className="text-slate-500 text-sm mb-2">{ex.company}</div>
                    <p className="text-slate-400 text-sm leading-relaxed">{ex.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* ── PROJECTS ── */}
      <section id="loyihalar" className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <SectionHeader label="LOYIHALAR" title="Nima yaratdim?" />
          <div className="grid md:grid-cols-2 gap-5">
            {DATA.projects.map((p, i) => (
              <ProjectCard key={p.title} p={p} idx={i} />
            ))}
          </div>
        </div>
      </section>

      {/* ── EDUCATION ── */}
      <section id="talim" className="py-24 px-6 bg-[#070d18]">
        <div className="max-w-3xl mx-auto">
          <SectionHeader label="TA'LIM" title="O'qish tarixi" />
          {DATA.education.map((e, i) => (
            <div
              key={i}
              className="flex flex-wrap justify-between items-start gap-3 p-6 bg-slate-900 border border-slate-800 rounded-xl mb-3"
            >
              <div>
                <h3 className="font-syne font-bold text-slate-100 mb-1">{e.school}</h3>
                <p className="text-slate-500 text-sm">{e.degree}</p>
              </div>
              <span className="font-mono text-xs text-teal-400 whitespace-nowrap">{e.period}</span>
            </div>
          ))}
        </div>
      </section>

      {/* ── CONTACT ── */}
      <section id="aloqa" className="py-24 px-6">
        <div className="max-w-2xl mx-auto">
          <SectionHeader label="ALOQA" title="Gaplashaylik!" />
          <div className="grid grid-cols-2 gap-4 mb-8">
            {[
              { icon: "📧", label: "Email", val: DATA.email, href: `mailto:${DATA.email}` },
              { icon: "📱", label: "Telefon", val: DATA.phone, href: `tel:${DATA.phone}` },
              { icon: "💬", label: "Telegram", val: "@Abdullayev_developer_uz", href: DATA.telegram },
              { icon: "🐙", label: "GitHub", val: "Abdullayev-developer", href: DATA.github },
            ].map((c) => (
              <a
                key={c.label}
                href={c.href}
                target="_blank"
                rel="noreferrer"
                className="contact-card group flex items-center gap-4 p-4 bg-slate-900 border border-slate-800 hover:border-teal-400 rounded-xl transition-colors no-underline"
              >
                <span className="text-2xl">{c.icon}</span>
                <div>
                  <div className="font-syne font-semibold text-xs text-slate-500 tracking-widest mb-0.5 uppercase">
                    {c.label}
                  </div>
                  <div className="text-slate-400 text-sm truncate">{c.val}</div>
                </div>
              </a>
            ))}
          </div>
          <ContactForm />
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer className="py-8 border-t border-slate-800 text-center">
        <p className="font-mono text-xs text-slate-700">
          © {new Date().getFullYear()} {DATA.name} — Sevgi bilan yaratilgan 💚
        </p>
      </footer>
    </>
  )
}

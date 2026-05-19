import { useEffect, useState } from 'react'

const contactEmail = 'gilangbaharii1495@gmail.com' // Ganti dengan email kamu

const translations = {
  id: {
    header: {
      subtitle: 'Gilang Baharii',
      title: 'Junior Web Developer yang siap membantu anda!'
    },
    hero: {
      greeting: '👋 Halo, saya siap wujudkan website yang bekerja untuk bisnis kamu.',
      title: 'Bisnis Tanpa Website di 2026? Kamu Sedang Kasih Pelanggan ke Kompetitor.',
      description: 'Saya bangun website yang bukan sekadar cantik — tapi bekerja keras menghasilkan untuk bisnis kamu. Setiap hari, 24 jam.',
      btnProjects: 'Mulai Sekarang — Gratis Konsultasi',
      btnContact: 'Konsultasi Gratis'
    },
    vision: {
      label: 'Masalah yang Sering Terjadi',
      title: 'Saya tidak sekadar bikin website. Saya bikin pengalaman digital yang mencerminkan nilai bisnis kamu — cepat, bersih, dan langsung to the point.',
      description: 'Fakta yang tidak enak didengar: 75% orang menilai kredibilitas bisnis dari websitenya. Kalau website kamu lambat, kuno, atau tidak ada sama sekali — mereka pergi. Tanpa balik lagi. Dan kamu tidak akan pernah tahu berapa banyak calon pelanggan yang sudah hilang hari ini.',
      cards: {
        frontend: { title: 'Desain selesai tepat waktu.', desc: 'Tidak ada alasan, tidak ada drama.' },
        backend: { title: 'Setiap elemen punya tujuan.', desc: 'Bukan sekadar dekorasi.' },
        ai: { title: '3x revisi gratis sesuai brief awal.', desc: 'Karena proyek yang dimulai dengan komunikasi baik tidak butuh lebih dari itu.' },
        speed: { title: 'Website yang bekerja untuk kamu.', desc: 'Solusi digital yang mendukung bisnis 24/7.' }
      }
    },
    skills: {
      label: 'Layanan Saya',
      title: 'Satu tujuan, banyak solusi:',
      subtitle: 'Dari company profile sampai landing page konversi, semua dirancang untuk bisnis kamu.',
      items: [
        { title: 'Company Profile', desc: 'Buat bisnis kamu tampil sekelas perusahaan Fortune 500, tanpa budget Fortune 500.' },
        { title: 'Toko Online', desc: 'Platform jual beli yang bekerja saat kamu tidur, makan, dan liburan.' },
        { title: 'Web App & Dashboard', desc: 'Sistem digital yang memangkas waktu kerja manual kamu hingga 80%.' },
        { title: 'Landing Page', desc: 'Satu halaman. Satu tujuan. Maksimal konversi.' }
      ]
    },
    testimonials: {
      label: 'Social Proof',
      title: 'Saya tidak butuh ratusan klien untuk membuktikan kualitas. Satu proyek yang dikerjakan serius lebih berbicara dari seribu janji kosong.',
      items: [
        {
          name: '100% klien puas',
          role: '3x revisi gratis • Respons dalam 24 jam • Harga transparan, tanpa biaya tersembunyi',
          text: 'Saya menyelesaikan proyek dengan fokus pada kualitas, komunikasi cepat, dan hasil yang benar-benar bekerja untuk bisnis.'
        }
      ]
    },
    contact: {
      label: 'Siap Berkolaborasi',
      title: 'Kompetitor kamu sudah online. Pertanyaannya — sampai kapan kamu mau menunggu?',
      button: 'Saya Siap — Hubungi Sekarang',
      description: 'Hubungi saya sekarang. Konsultasi gratis, tanpa basa-basi, langsung ke solusi.',
      subject: 'Halo Gilang / Konsultasi Website',
      body: 'Halo Gilang,\n\nSaya ingin mendiskusikan proyek website saya dan mengatur waktu konsultasi.\n\nTerima kasih,\n'
    },
    footer: '© 2026 Portfolio Web Developer — Website bisnis profesional, modern, dan konversi tinggi.'
  },
  en: {
    header: {
      subtitle: 'Gilang Baharii',
      title: 'Junior Web Developer ready to help you!'
    },
    hero: {
      greeting: '👋 Hi, I help your business grow online.',
      title: 'No website in 2026? You’re handing customers to competitors.',
      description: 'I build websites that are not just beautiful — they work hard to generate results for your business. Every day, 24 hours a day.',
      btnProjects: 'Start Now — Free Consultation',
      btnContact: 'Free Consultation'
    },
    vision: {
      label: 'Common Problems',
      title: 'I don’t just sell templates. I build websites tailored to your business — with one clear goal: converting visitors into customers.',
      description: 'The uncomfortable truth: 75% of people judge a business by its website. If your website is slow, outdated, or missing — they leave. Never to return. And you’ll never know how many potential customers were lost today.',
      cards: {
        frontend: { title: 'Design delivered on time.', desc: 'No excuses, no drama.' },
        backend: { title: 'Every element has a purpose.', desc: 'Not just decoration.' },
        ai: { title: '3x free revisions based on the initial brief.', desc: 'Because projects that start with good communication don’t need more than that.' },
        speed: { title: 'A website that works for you.', desc: 'A digital solution that supports your business 24/7.' }
      }
    },
    skills: {
      label: 'Services',
      title: 'One goal, many solutions:',
      subtitle: 'From company profiles to high-converting landing pages, built for your business.',
      items: [
        { title: 'Company Profile', desc: 'Make your business look Fortune 500 level, without Fortune 500 costs.' },
        { title: 'Online Store', desc: 'A sales platform that works while you sleep, eat, and vacation.' },
        { title: 'Web App & Dashboard', desc: 'A digital system that cuts manual work time by up to 80%.' },
        { title: 'Landing Page', desc: 'One page. One purpose. Maximum conversion.' }
      ]
    },
    testimonials: {
      label: 'Social Proof',
      title: 'I don’t need hundreds of clients to prove quality. One project done seriously speaks louder than a thousand empty promises.',
      items: [
        {
          name: '100% client satisfaction',
          role: '3x free revisions • 24h response • Transparent pricing, no hidden fees',
          text: 'I deliver quality work with fast communication and results that truly support business growth.'
        }
      ]
    },
    contact: {
      label: 'Ready to Collaborate',
      title: 'Your competitors are already online. The real question is — how long will you wait?',
      button: 'I’m Ready — Contact Now',
      description: 'Contact me now. Free consultation, no nonsense, straight to solutions.',
      subject: 'Hello Gilang / Website Consultation',
      body: 'Hello Gilang,\n\nI would like to discuss my website project and schedule a consultation.\n\nThank you,\n'
    },
    footer: '© 2026 Portfolio Web Developer — Professional business websites with modern design.'
  }
}

function App() {
  const [darkMode, setDarkMode] = useState(false)
  const [language, setLanguage] = useState('id')
  const t = translations[language]

  useEffect(() => {
    const savedTheme = localStorage.getItem('theme')
    const savedLang = localStorage.getItem('language')
    const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches
    setDarkMode(savedTheme ? savedTheme === 'dark' : prefersDark)
    if (savedLang) setLanguage(savedLang)
  }, [])

  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode)
    localStorage.setItem('theme', darkMode ? 'dark' : 'light')
  }, [darkMode])

  useEffect(() => {
    localStorage.setItem('language', language)
  }, [language])

  return (
    <div className={`min-h-screen transition-colors duration-500 ${darkMode ? 'bg-slate-950 text-slate-100' : 'bg-[#fff6ff] text-slate-950'} fade-in`}>
      <div className={`absolute inset-x-0 top-0 h-80 pointer-events-none ${darkMode ? 'bg-[radial-gradient(circle_at_top_right,_rgba(56,189,248,0.16),transparent_28%),radial-gradient(circle_at_bottom_left,_rgba(125,211,252,0.1),transparent_24%)]' : 'bg-[radial-gradient(circle_at_top_left,_rgba(236,72,153,0.2),transparent_30%),radial-gradient(circle_at_top_right,_rgba(59,130,246,0.16),transparent_26%)]'}`} />
      <div className="relative mx-auto max-w-7xl px-6 py-8 lg:px-10">
        <header className="flex items-center justify-between py-4 fade-in-delayed">
          <div>
            <p className="text-sm uppercase tracking-[0.35em] text-slate-500 dark:text-slate-400">{t.header.subtitle}</p>
            <h1 className="text-2xl font-semibold tracking-tight text-slate-900 dark:text-slate-50">{t.header.title}</h1>
          </div>
          <div className="flex gap-3">
            <button
              onClick={() => setLanguage(language === 'id' ? 'en' : 'id')}
              className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-800 shadow-soft transition hover:border-slate-300 hover:bg-slate-50 dark:border-cyan-500/30 dark:bg-slate-900 dark:text-slate-100 dark:hover:bg-slate-800"
            >
              {language === 'id' ? 'ID' : 'US'}
            </button>
            <button
              onClick={() => setDarkMode((prev) => !prev)}
              aria-label="Toggle theme"
              className="relative inline-flex h-12 w-24 items-center rounded-full border border-slate-200 bg-white px-1 shadow-soft transition dark:border-cyan-500/30 dark:bg-slate-900"
            >
              <span className="sr-only">Toggle theme</span>
              <span className={`absolute left-1 top-1 h-10 w-10 rounded-full bg-gradient-to-br from-orange-400 to-amber-400 shadow-lg transition-transform duration-300 ease-out ${darkMode ? 'translate-x-12 bg-slate-100 dark:bg-cyan-400' : 'translate-x-0 bg-orange-400'}`} />
              <span className="pointer-events-none absolute inset-y-0 left-0 flex w-full items-center justify-between px-2 text-xs font-semibold uppercase text-slate-500 dark:text-slate-300">
                <span>☀️</span>
                <span>🌙</span>
              </span>
            </button>
          </div>
        </header>

        <main className="grid gap-12 pt-6 lg:grid-cols-[1fr_1.2fr] lg:items-start fade-in-delayed">
          <section className="space-y-6 fade-in-delayed">
            <span className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white/80 px-4 py-2 text-sm font-semibold text-slate-700 shadow-soft backdrop-blur dark:border-slate-700 dark:bg-slate-900/80 dark:text-slate-100">
              {t.hero.greeting}</span>
            <figure className="fade-in-1s">
              <img src="/gilang.png" alt="Gilang Baharii - Web Developer" className="w-full h-96 rounded-3xl shadow-xl object-cover" />
            </figure>
            <div className="space-y-4">
              <h2 className="text-4xl font-semibold tracking-tight text-slate-950 dark:text-white sm:text-5xl">{t.hero.title}</h2>
              <p className="max-w-xl text-base leading-8 text-slate-600 dark:text-slate-300">{t.hero.description}</p>
            </div>
            <div className="flex flex-col gap-4 sm:flex-row">
              <a href="#work" className="inline-flex w-full items-center justify-center rounded-full bg-gradient-to-r from-sky-500 via-fuchsia-500 to-orange-400 px-6 py-3 text-sm font-semibold text-white shadow-soft transition hover:opacity-95 sm:w-auto">{t.hero.btnProjects}</a>
              <a href="#contact" className="inline-flex w-full items-center justify-center rounded-full border border-slate-200 bg-white px-6 py-3 text-sm font-semibold text-slate-900 transition hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:bg-slate-800 sm:w-auto">{t.hero.btnContact}</a>
            </div>
          </section>

          <section className="space-y-6 rounded-[32px] border border-slate-200 bg-gradient-to-br from-white via-slate-50 to-fuchsia-50 p-8 shadow-soft backdrop-blur dark:border-transparent dark:bg-[radial-gradient(circle_at_top_right,_rgba(14,165,233,0.16),transparent_24%),linear-gradient(180deg,#020617_0%,#08132b_100%)] fade-in-delayed">
            <div className="space-y-4">
              <p className="text-sm uppercase tracking-[0.3em] text-slate-500 dark:text-slate-400">{t.vision.label}</p>
              <h3 className="text-2xl font-semibold text-slate-950 dark:text-white">{t.vision.title}</h3>
              <p className="text-slate-600 dark:text-slate-300">{t.vision.description}</p>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-3xl border border-slate-200 bg-gradient-to-br from-fuchsia-50 via-sky-50 to-white p-5 shadow-soft dark:border-transparent dark:bg-gradient-to-br dark:from-fuchsia-500/20 dark:to-pink-500/10 dark:backdrop-blur">
                <p className="text-xl font-semibold text-slate-900 dark:text-white">{t.vision.cards.frontend.title}</p>
                <p className="mt-2 text-slate-600 dark:text-slate-300">{t.vision.cards.frontend.desc}</p>
              </div>
              <div className="rounded-3xl border border-slate-200 bg-gradient-to-br from-sky-50 via-cyan-50 to-white p-5 shadow-soft dark:border-transparent dark:bg-gradient-to-br dark:from-cyan-500/20 dark:to-sky-500/10 dark:backdrop-blur">
                <p className="text-xl font-semibold text-slate-900 dark:text-white">{t.vision.cards.backend.title}</p>
                <p className="mt-2 text-slate-600 dark:text-slate-300">{t.vision.cards.backend.desc}</p>
              </div>
              <div className="rounded-3xl border border-slate-200 bg-gradient-to-br from-violet-50 via-fuchsia-50 to-white p-5 shadow-soft dark:border-transparent dark:bg-gradient-to-br dark:from-violet-500/20 dark:to-purple-500/10 dark:backdrop-blur">
                <p className="text-xl font-semibold text-slate-900 dark:text-white">{t.vision.cards.ai.title}</p>
                <p className="mt-2 text-slate-600 dark:text-slate-300">{t.vision.cards.ai.desc}</p>
              </div>
              <div className="rounded-3xl border border-slate-200 bg-gradient-to-br from-orange-50 via-amber-50 to-white p-5 shadow-soft dark:border-transparent dark:bg-gradient-to-br dark:from-orange-500/20 dark:to-amber-500/10 dark:backdrop-blur">
                <p className="text-xl font-semibold text-slate-900 dark:text-white">{t.vision.cards.speed.title}</p>
                <p className="mt-2 text-slate-600 dark:text-slate-300">{t.vision.cards.speed.desc}</p>
              </div>
            </div>
          </section>
        </main>

        <section id="work" className="mt-20 space-y-8 fade-in-delayed">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.35em] text-slate-500 dark:text-slate-400">{t.skills.label}</p>
              <h2 className="text-3xl font-semibold text-slate-950 dark:text-white">{t.skills.title}</h2>
            </div>
            <p className="max-w-xl text-slate-600 dark:text-slate-300">{t.skills.subtitle}</p>
          </div>

          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {t.skills.items.map((skill, idx) => {
              const gradients = [
                { light: 'from-fuchsia-100 via-pink-50 to-white', dark: 'from-fuchsia-500/20 to-pink-500/10' },
                { light: 'from-sky-100 via-cyan-50 to-white', dark: 'from-cyan-500/20 to-sky-500/10' },
                { light: 'from-violet-100 via-purple-50 to-white', dark: 'from-violet-500/20 to-purple-500/10' },
                { light: 'from-amber-100 via-orange-50 to-white', dark: 'from-orange-500/20 to-amber-500/10' }
              ]
              const g = gradients[idx % 4]
              return (
                <article key={skill.title} className={`rounded-3xl border border-slate-200 bg-gradient-to-br ${g.light} p-6 shadow-soft transition hover:-translate-y-1 hover:shadow-glow dark:border-transparent dark:bg-gradient-to-br dark:${g.dark} dark:backdrop-blur`}>
                  <h3 className="text-xl font-semibold text-slate-950 dark:text-white">{skill.title}</h3>
                  <p className="mt-3 text-slate-600 dark:text-slate-300">{skill.desc}</p>
                </article>
              )
            })}
          </div>
        </section>

        <section className="mt-20 space-y-8 fade-in-delayed">
          <div>
            <p className="text-sm uppercase tracking-[0.35em] text-slate-500 dark:text-slate-400">{t.testimonials.label}</p>
            <h2 className="mt-3 text-3xl font-semibold text-slate-950 dark:text-white">{t.testimonials.title}</h2>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {t.testimonials.items.map((testimonial) => (
              <div key={testimonial.name} className="rounded-[28px] border border-slate-200 bg-gradient-to-br from-slate-50 via-sky-50 to-slate-50 p-6 shadow-soft transition hover:-translate-y-1 dark:border-transparent dark:bg-gradient-to-br dark:from-cyan-500/15 dark:to-blue-500/10 dark:backdrop-blur">
                <p className="text-slate-600 dark:text-slate-300">"{testimonial.text}"</p>
                <div className="mt-5 flex items-center gap-3">
                  <div className="h-12 w-12 rounded-full bg-gradient-to-br from-sky-300 to-cyan-300 text-slate-900 grid place-items-center dark:from-cyan-400 dark:to-sky-400 dark:text-slate-950 font-semibold">{testimonial.name.charAt(0)}</div>
                  <div>
                    <p className="font-semibold text-slate-950 dark:text-white">{testimonial.name}</p>
                    <p className="text-sm text-slate-500 dark:text-slate-400">{testimonial.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section id="contact" className="mt-20 rounded-[32px] border border-slate-200 bg-gradient-to-r from-slate-50 via-sky-50 to-slate-100 p-8 text-slate-950 shadow-soft transition hover:shadow-glow dark:border-transparent dark:bg-gradient-to-br dark:from-slate-950 dark:via-blue-950/30 dark:to-slate-950 dark:text-white fade-in-delayed">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.35em] text-slate-500 dark:text-sky-300">{t.contact.label}</p>
              <h2 className="text-3xl font-semibold">{t.contact.title}</h2>
            </div>
            <a href={`mailto:${contactEmail}?subject=${encodeURIComponent(t.contact.subject)}&body=${encodeURIComponent(t.contact.body)}`} className="inline-flex items-center justify-center rounded-full bg-gradient-to-r from-sky-500 to-cyan-400 px-6 py-3 text-sm font-semibold text-white shadow-lg transition hover:shadow-2xl hover:scale-105 dark:text-slate-950">{t.contact.button}</a>
          </div>
          <p className="mt-5 max-w-2xl text-slate-600 dark:text-slate-200">{t.contact.description}</p>
        </section>

        <footer className="mt-16 border-t border-slate-200 pt-8 text-sm text-slate-500 dark:border-slate-800 dark:text-slate-400">
          {t.footer}
        </footer>
      </div>
    </div>
  )
}

export default App

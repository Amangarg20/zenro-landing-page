import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Award,
  BriefcaseBusiness,
  Check,
  ChevronDown,
  CircleDollarSign,
  CreditCard,
  ClipboardCheck,
  Clock3,
  Download,
  FileCheck2,
  Globe2,
  GraduationCap,
  Handshake,
  Languages,
  Menu,
  MessageCircle,
  Mic2,
  PlayCircle,
  ShieldCheck,
  Sparkles,
  Star,
  Target,
  Users,
  X
} from "lucide-react";

const navItems = [
  ["Programs", "programs"],
  ["Why Zenro", "why-zenro"],
  ["Career Pathway", "pathway"],
  ["Success Stories", "stories"],
  ["FAQ", "faq"],
  ["Contact", "contact"]
];

const trustPoints = [
  "Live Online Classes",
  "Native Trainer Exposure",
  "Career Readiness",
  "Mentor Support",
  "Curated Japan Webinars"
];

const japanCards = [
  {
    icon: BriefcaseBusiness,
    title: "Career demand is changing",
    text: "Japan’s ageing workforce is creating long-term demand for globally prepared talent across multiple sectors."
  },
  {
    icon: Globe2,
    title: "International exposure",
    text: "Japanese language can become a practical career skill for professionals who want a globally focused path."
  },
  {
    icon: ShieldCheck,
    title: "Stable work culture",
    text: "Japan is known for structure, safety, process discipline, and professional growth through consistency."
  },
  {
    icon: Target,
    title: "Personal transformation",
    text: "A Japan pathway builds more than language. It develops clarity, confidence, culture readiness, and discipline."
  }
];

const zenroAdvantages = [
  "Language + career readiness",
  "Mentor guidance",
  "Japan career webinars",
  "Profile building",
  "Native trainer exposure",
  "Interview preparation",
  "Workplace orientation"
];

const traditionalGaps = [
  "Grammar focused",
  "No clear roadmap",
  "Limited speaking exposure",
  "No career guidance"
];

const programs = [
  {
    name: "N5 Foundation",
    price: "₹17,999",
    duration: "5 months",
    hours: "100 hours",
    trainer: "Indian Japanese trainers",
    bestFor: "Beginners and working professionals starting from zero",
    accent: "from-red-600 to-rose-500",
    highlights: [
      "Live Japanese classes",
      "Hiragana, Katakana and basic Kanji",
      "N5 grammar, vocabulary, reading and listening",
      "Weekly quizzes and N5 mock tests",
      "Basic Japan career orientation"
    ]
  },
  {
    name: "N4 Career Foundation",
    price: "₹24,999",
    duration: "5 months",
    hours: "100 hours",
    trainer: "Native Japanese trainers plus support trainers",
    bestFor: "Students who have completed N5 or equivalent",
    accent: "from-zinc-950 to-zinc-700",
    highlights: [
      "Live N4 classes",
      "Native Japanese trainer exposure",
      "Speaking drills and monthly mock tests",
      "Workplace Japanese basics",
      "Curated Zenro Select webinars"
    ]
  },
  {
    name: "Career Readiness Track",
    price: "Level based",
    duration: "Runs with N5/N4",
    hours: "Mentor-led",
    trainer: "Career mentors",
    bestFor: "Students who want clarity, profile direction and interview readiness",
    accent: "from-emerald-600 to-teal-500",
    highlights: [
      "Japan career awareness sessions",
      "Personal roadmap and skill gap identification",
      "Resume basics and profile evaluation",
      "Mock interviews for N4 students",
      "Document readiness checklist"
    ]
  },
  {
    name: "Zenro Japan Career Program",
    price: "₹39,999-₹44,999",
    duration: "10 months",
    hours: "N5 + N4 + Career Track",
    trainer: "Indian, native and mentor support",
    bestFor: "Serious students who want Japanese language plus Japan career preparation",
    accent: "from-amber-500 via-red-500 to-emerald-600",
    featured: true,
    highlights: [
      "N5 Foundation + N4 Career Foundation",
      "Native Japanese trainer exposure",
      "Curated Zenro Select career webinars",
      "Career mentor support and profile building",
      "Possible employer interview access for eligible candidates"
    ]
  }
];

const pathway = [
  ["Learn Japanese", Languages],
  ["Build Career Clarity", Target],
  ["Strengthen Your Profile", FileCheck2],
  ["Prepare For Interviews", Mic2],
  ["Possible Japan Opportunities", Handshake],
  ["Visa Support After Selection", ClipboardCheck]
];

const selectFeatures = [
  "Curated work in Japan webinars",
  "Sector specific opportunity sessions",
  "Native Japanese speaking drills",
  "Mentor led career sessions",
  "Japan culture readiness",
  "Interview readiness workshops"
];

const audiences = [
  ["Working Professionals", BriefcaseBusiness],
  ["Students", GraduationCap],
  ["Skilled Workers", Award],
  ["Hospitality Candidates", Star],
  ["IT Professionals", Globe2],
  ["Career Switchers", Sparkles]
];

const stories = [
  {
    name: "Beginner to roadmap-ready",
    role: "Working professional",
    quote:
      "Zenro made Japanese feel connected to an actual direction. I understood what to learn, how to prepare, and what a Japan pathway could look like."
  },
  {
    name: "More speaking confidence",
    role: "N4 learner",
    quote:
      "The native trainer exposure and speaking drills helped me move beyond textbook learning and prepare for real conversations."
  },
  {
    name: "Career clarity first",
    role: "Career switcher",
    quote:
      "The mentor sessions helped me identify gaps in my profile and build a practical plan before thinking about interviews."
  }
];

const mediaStories = [
  {
    type: "video",
    src: "/media/sagar-testimonial.mp4",
    title: "Student Testimonial",
    label: "Sagar shares his Zenro experience"
  },
  {
    type: "video",
    src: "/media/trust-building-reel.mp4",
    title: "Trust Building Session",
    label: "Inside Zenro's guided readiness ecosystem"
  },
  {
    type: "video",
    src: "/media/student-interaction.mp4",
    title: "Student Interaction",
    label: "Learners building speaking confidence"
  },
  {
    type: "video",
    src: "/media/japan-readiness-session.mp4",
    title: "Japan Readiness Moment",
    label: "Career-focused exposure for serious aspirants"
  },
  {
    type: "image",
    src: "/media/training-session.jpg",
    title: "Operational Exposure",
    label: "Students learning through practical sessions"
  },
  {
    type: "image",
    src: "/media/japanese-team.jpg",
    title: "Japan Network Credibility",
    label: "Building confidence through real interactions"
  },
  {
    type: "image",
    src: "/media/student-interaction-photo.jpg",
    title: "Mentor Interaction",
    label: "Guided discussion around Japan readiness"
  }
];

const paymentOptions = [
  ["Razorpay", "Cards, UPI and net banking support", CreditCard],
  ["HDFC Bank", "Bank transfer and payment link support", CircleDollarSign],
  ["ShopSe", "Consumer financing option where available", ClipboardCheck]
];

const faqs = [
  {
    q: "Is Zenro only a Japanese language institute?",
    a: "No. Zenro offers Japanese language training along with career readiness support, mentor guidance, curated webinars, profile building and Japan pathway awareness."
  },
  {
    q: "Can beginners join the July Intake?",
    a: "Yes. Beginners can start with the N5 Foundation Program, which is designed for working professionals starting from zero."
  },
  {
    q: "Does Zenro provide employer interview access?",
    a: "Students who meet Zenro’s eligibility criteria may be considered for suitable Japan opportunities and employer interviews. This is not automatic placement."
  },
  {
    q: "What is the seat booking amount?",
    a: "Students can block a July Intake seat with ₹5,000. The remaining fee must be paid within 30 days to confirm enrollment."
  },
  {
    q: "Is there an installment model?",
    a: "No. The brief specifies no installment model. Enrollment is confirmed only after full fee payment."
  },
  {
    q: "What happens after employer selection?",
    a: "Visa and documentation support is provided after employer selection, subject to applicable rules, documentation and other conditions."
  }
];

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0 }
};

function scrollToId(id) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
}

function SectionHeader({ eyebrow, title, text, light = false }) {
  return (
    <motion.div
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.35 }}
      transition={{ duration: 0.55 }}
      className="mx-auto mb-12 max-w-3xl text-center"
    >
      <p className={`mb-3 text-sm font-bold uppercase tracking-[0.18em] ${light ? "text-red-200" : "text-red-600"}`}>
        {eyebrow}
      </p>
      <h2 className={`text-3xl font-black leading-tight sm:text-4xl lg:text-5xl ${light ? "text-white" : "text-zinc-950"}`}>
        {title}
      </h2>
      {text && <p className={`mt-5 text-base leading-8 sm:text-lg ${light ? "text-zinc-300" : "text-zinc-600"}`}>{text}</p>}
    </motion.div>
  );
}

function PrimaryButton({ children, dark = false, icon: Icon = ArrowRight, onClick }) {
  return (
    <button
      onClick={onClick}
      className={`group inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 text-sm font-bold transition duration-300 ${
        dark
          ? "bg-white text-zinc-950 hover:bg-red-50"
          : "bg-zinc-950 text-white shadow-glow hover:bg-red-700"
      }`}
    >
      {children}
      <Icon className="h-4 w-4 transition group-hover:translate-x-0.5" />
    </button>
  );
}

function OutlineButton({ children, icon: Icon = Download, onClick }) {
  return (
    <button
      onClick={onClick}
      className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-zinc-300 bg-white/80 px-6 text-sm font-bold text-zinc-950 backdrop-blur transition duration-300 hover:border-red-300 hover:bg-red-50"
    >
      {children}
      <Icon className="h-4 w-4" />
    </button>
  );
}

function JapanMotif({ dark = false }) {
  const line = dark ? "bg-white/10" : "bg-zinc-900/10";
  const petal = dark ? "bg-red-200/20" : "bg-red-200/45";

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className={`absolute right-[-7rem] top-24 h-64 w-64 rounded-full border ${dark ? "border-red-200/10" : "border-red-200/40"}`} />
      <div className={`absolute bottom-12 left-[-5rem] h-40 w-72 ${dark ? "bg-white/[0.035]" : "bg-zinc-950/[0.035]"}`} style={{ clipPath: "polygon(50% 0, 100% 100%, 0 100%)" }} />
      <div className={`absolute bottom-12 left-20 h-24 w-44 ${dark ? "bg-red-200/[0.055]" : "bg-red-100/70"}`} style={{ clipPath: "polygon(50% 0, 100% 100%, 0 100%)" }} />
      {[12, 28, 48, 66, 82].map((left, index) => (
        <span
          key={left}
          className={`absolute h-3 w-2 rounded-full ${petal}`}
          style={{
            left: `${left}%`,
            top: `${16 + index * 13}%`,
            transform: `rotate(${25 + index * 19}deg)`
          }}
        />
      ))}
      <div className={`absolute left-8 top-1/3 h-px w-28 ${line}`} />
      <div className={`absolute right-16 bottom-1/3 h-px w-36 ${line}`} />
    </div>
  );
}

function MediaCarousel({ compact = false }) {
  const [active, setActive] = useState(0);
  const current = mediaStories[active];

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActive((item) => (item + 1) % mediaStories.length);
    }, 5000);

    return () => window.clearInterval(timer);
  }, []);

  return (
    <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.07] p-3 shadow-2xl backdrop-blur-xl">
      <div className="relative overflow-hidden rounded-[1.5rem] bg-zinc-900">
        <div className={`${compact ? "aspect-[4/5]" : "aspect-[16/11]"} w-full`}>
          {current.type === "video" ? (
            <video
              key={current.src}
              src={current.src}
              className="h-full w-full object-cover"
              muted
              playsInline
              autoPlay
              loop
              controls={false}
              onClick={(event) => {
                event.currentTarget.muted = false;
                event.currentTarget.controls = true;
                event.currentTarget.play();
              }}
            />
          ) : (
            <img src={current.src} alt={current.title} className="h-full w-full object-cover" />
          )}
        </div>
        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-zinc-950 via-zinc-950/55 to-transparent p-5 text-white">
          <div className="flex items-end justify-between gap-4">
            <div>
              <p className="text-xs font-black uppercase tracking-[0.18em] text-red-200">Success Story</p>
              <h3 className="mt-2 text-xl font-black">{current.title}</h3>
              <p className="mt-1 text-sm font-semibold text-zinc-300">{current.label}</p>
            </div>
            {current.type === "video" && (
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-white text-zinc-950 shadow-lg">
                <PlayCircle className="h-6 w-6" />
              </div>
            )}
          </div>
        </div>
      </div>
      <div className="mt-4 flex items-center justify-center gap-2">
        {mediaStories.map((item, index) => (
          <button
            key={item.src}
            onClick={() => setActive(index)}
            className={`h-2 rounded-full transition-all ${active === index ? "w-8 bg-red-500" : "w-2 bg-white/30"}`}
            aria-label={`Show ${item.title}`}
          />
        ))}
      </div>
      <p className="mt-3 text-center text-xs font-semibold text-zinc-300">Slides change every 5 seconds. Tap a video to watch with sound and controls.</p>
    </div>
  );
}

function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-zinc-950/85 backdrop-blur-xl">
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <button onClick={() => scrollToId("top")} className="flex items-center gap-3">
          <img src="/zenro-logo.png" alt="Zenro" className="h-9 w-9 rounded-full object-contain" />
          <div className="text-left">
            <p className="text-base font-black text-white">ZENRO</p>
            <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-zinc-400">Japan Pathway</p>
          </div>
        </button>

        <div className="hidden items-center gap-7 lg:flex">
          {navItems.map(([label, id]) => (
            <button key={id} onClick={() => scrollToId(id)} className="text-sm font-semibold text-zinc-300 transition hover:text-white">
              {label}
            </button>
          ))}
        </div>

        <div className="hidden lg:block">
          <PrimaryButton dark onClick={() => scrollToId("contact")}>Book Free Counselling</PrimaryButton>
        </div>

        <button onClick={() => setOpen(!open)} className="rounded-full border border-white/10 p-2 text-white lg:hidden">
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {open && (
        <div className="border-t border-white/10 bg-zinc-950 px-4 py-5 lg:hidden">
          <div className="mx-auto grid max-w-7xl gap-2">
            {navItems.map(([label, id]) => (
              <button
                key={id}
                onClick={() => {
                  setOpen(false);
                  scrollToId(id);
                }}
                className="rounded-xl px-3 py-3 text-left text-sm font-semibold text-zinc-200 hover:bg-white/5"
              >
                {label}
              </button>
            ))}
            <PrimaryButton dark onClick={() => scrollToId("contact")}>Book Free Counselling</PrimaryButton>
          </div>
        </div>
      )}
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="relative overflow-hidden bg-zinc-950 pt-28 text-white sm:pt-32">
      <JapanMotif dark />
      <div className="absolute inset-0 opacity-70">
        <div className="absolute left-1/2 top-0 h-[560px] w-[560px] -translate-x-1/2 rounded-full bg-red-600/20 blur-3xl" />
        <div className="absolute right-0 top-24 h-80 w-80 rounded-full bg-emerald-500/10 blur-3xl" />
        <div className="absolute left-0 bottom-0 h-72 w-72 rounded-full bg-amber-400/10 blur-3xl" />
      </div>
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,.055)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.055)_1px,transparent_1px)] bg-[size:72px_72px] [mask-image:linear-gradient(to_bottom,black,transparent)]" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 pb-20 sm:px-6 lg:grid-cols-[1.05fr_.95fr] lg:px-8 lg:pb-28">
        <motion.div variants={fadeUp} initial="hidden" animate="visible" transition={{ duration: 0.65 }}>
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/10 px-4 py-2 text-sm font-bold text-red-100 backdrop-blur">
            <Sparkles className="h-4 w-4 text-red-300" />
            July Intake Now Open
          </div>
          <h1 className="max-w-4xl text-5xl font-black leading-[1.02] sm:text-6xl lg:text-7xl">
            Learn Japanese With A Real Japan Career Pathway
          </h1>
          <p className="mt-7 max-w-2xl text-lg leading-8 text-zinc-300 sm:text-xl">
            Join Zenro’s July Intake and start your Japanese journey with live classes, native trainer exposure, career webinars, mentor guidance, and structured career readiness support.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <PrimaryButton dark onClick={() => scrollToId("contact")}>Book Free Counselling</PrimaryButton>
            <OutlineButton onClick={() => scrollToId("programs")}>Download Brochure</OutlineButton>
          </div>
          <div className="mt-9 flex flex-wrap gap-3">
            {trustPoints.map((point) => (
              <span key={point} className="rounded-full border border-white/10 bg-white/10 px-4 py-2 text-sm font-semibold text-zinc-200">
                {point}
              </span>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="relative"
        >
          <MediaCarousel compact />
        </motion.div>
      </div>
    </section>
  );
}

function WhyJapan() {
  return (
    <section className="relative overflow-hidden bg-white px-4 py-20 sm:px-6 lg:px-8">
      <JapanMotif />
      <div className="relative mx-auto max-w-7xl">
        <SectionHeader
          eyebrow="Why Japan"
          title="Japan Is Creating One Of The Biggest Global Career Opportunities"
          text="For serious learners, Japanese is not just another language. It can become a practical bridge to international exposure, structured work culture, and long-term professional transformation."
        />
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {japanCards.map(({ icon: Icon, title, text }, index) => (
            <motion.div
              key={title}
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.35 }}
              transition={{ delay: index * 0.08, duration: 0.5 }}
              className="rounded-3xl border border-zinc-200 bg-white p-6 shadow-soft transition duration-300 hover:-translate-y-1 hover:border-red-200"
            >
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-red-50 text-red-600">
                <Icon className="h-6 w-6" />
              </div>
              <h3 className="text-lg font-black">{title}</h3>
              <p className="mt-3 text-sm leading-7 text-zinc-600">{text}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function WhyZenro() {
  return (
    <section id="why-zenro" className="bg-zinc-50 px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          eyebrow="Why Zenro"
          title="Most Japanese Institutes Teach Language. Zenro Helps You Prepare For Japan."
          text="Zenro is designed for serious learners who want Japanese to become a career skill, not just a certificate."
        />
        <div className="grid gap-6 lg:grid-cols-2">
          <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} className="rounded-3xl border border-zinc-200 bg-white p-7">
            <p className="mb-6 text-sm font-black uppercase tracking-[0.18em] text-zinc-400">Traditional Institutes</p>
            <div className="grid gap-3">
              {traditionalGaps.map((item) => (
                <div key={item} className="flex items-center gap-3 rounded-2xl bg-zinc-50 p-4 text-zinc-600">
                  <X className="h-5 w-5 text-zinc-400" />
                  <span className="font-semibold">{item}</span>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            transition={{ delay: 0.08 }}
            className="rounded-3xl border border-red-200 bg-zinc-950 p-7 text-white shadow-glow"
          >
            <p className="mb-6 text-sm font-black uppercase tracking-[0.18em] text-red-200">Zenro Pathway Model</p>
            <div className="grid gap-3 sm:grid-cols-2">
              {zenroAdvantages.map((item) => (
                <div key={item} className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/10 p-4">
                  <Check className="h-5 w-5 text-red-300" />
                  <span className="font-semibold">{item}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function TrustSection() {
  const cards = [
    ["Structured student support", "Batch-based admissions, live classes, quizzes, mock tests and mentor checkpoints keep the journey organized.", Users],
    ["Operational credibility", "Eligibility criteria, document readiness, attendance expectations and evaluation steps make career support transparent.", ShieldCheck],
    ["Japan-focused ecosystem", "Language, culture, webinars, speaking drills and profile work are connected into one readiness system.", Globe2],
    ["Mentor guidance", "Serious students receive direction on role mapping, skill gaps, resumes, interviews and pathway planning.", MessageCircle]
  ];

  return (
    <section className="bg-white px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          eyebrow="Trust Architecture"
          title="A Premium Readiness System, Not A Loose Collection Of Classes"
          text="Zenro creates confidence by showing students what happens next, what is expected, and how their preparation connects to future Japan opportunities."
        />
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {cards.map(([title, text, Icon], index) => (
            <motion.div
              key={title}
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              transition={{ delay: index * 0.08 }}
              className="rounded-3xl border border-zinc-200 bg-gradient-to-b from-white to-zinc-50 p-6 transition hover:-translate-y-1 hover:shadow-soft"
            >
              <Icon className="mb-5 h-8 w-8 text-red-600" />
              <h3 className="text-lg font-black">{title}</h3>
              <p className="mt-3 text-sm leading-7 text-zinc-600">{text}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Programs() {
  return (
    <section id="programs" className="bg-zinc-950 px-4 py-20 text-white sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          light
          eyebrow="Programs"
          title="Choose The Japan Pathway That Matches Your Starting Point"
          text="Each program is built for the July Intake and designed to move students from language learning toward structured career readiness."
        />
        <div className="grid gap-5 lg:grid-cols-4">
          {programs.map((program, index) => (
            <motion.div
              key={program.name}
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              transition={{ delay: index * 0.08 }}
              className={`group relative rounded-3xl border p-5 transition duration-300 hover:-translate-y-2 ${
                program.featured ? "border-red-300 bg-white text-zinc-950 shadow-glow" : "border-white/10 bg-white/[0.07] text-white"
              }`}
            >
              {program.featured && (
                <div className="absolute -top-3 left-5 rounded-full bg-red-600 px-4 py-1 text-xs font-black text-white">
                  Flagship
                </div>
              )}
              <div className={`mb-5 h-2 rounded-full bg-gradient-to-r ${program.accent}`} />
              <h3 className="min-h-[58px] text-2xl font-black leading-tight">{program.name}</h3>
              <div className="mt-5">
                <p className="text-sm font-semibold opacity-70">Price</p>
                <p className="text-3xl font-black">{program.price}</p>
              </div>
              <div className="mt-5 grid gap-3 text-sm">
                {[
                  [Clock3, program.duration],
                  [Languages, program.hours],
                  [Users, program.trainer],
                  [Target, program.bestFor]
                ].map(([Icon, text]) => (
                  <div key={text} className="flex gap-3">
                    <Icon className={`mt-0.5 h-4 w-4 shrink-0 ${program.featured ? "text-red-600" : "text-red-300"}`} />
                    <span className="leading-6 opacity-85">{text}</span>
                  </div>
                ))}
              </div>
              <div className="mt-6 space-y-3">
                {program.highlights.map((item) => (
                  <div key={item} className="flex gap-2 text-sm">
                    <Check className={`mt-0.5 h-4 w-4 shrink-0 ${program.featured ? "text-emerald-600" : "text-emerald-300"}`} />
                    <span className="leading-6">{item}</span>
                  </div>
                ))}
              </div>
              <button
                onClick={() => scrollToId("contact")}
                className={`mt-7 flex w-full items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-black transition ${
                  program.featured ? "bg-zinc-950 text-white hover:bg-red-700" : "bg-white text-zinc-950 hover:bg-red-50"
                }`}
              >
                Apply For July Intake <ArrowRight className="h-4 w-4" />
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function CareerPathway() {
  return (
    <section id="pathway" className="relative overflow-hidden bg-white px-4 py-20 sm:px-6 lg:px-8">
      <JapanMotif />
      <div className="relative mx-auto max-w-7xl">
        <SectionHeader
          eyebrow="Career Pathway"
          title="A Clear Roadmap From Language Learning To Japan Readiness"
          text="The pathway is designed to reduce confusion, build confidence, and help serious students understand what preparation looks like at every stage."
        />
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-6">
          {pathway.map(([label, Icon], index) => (
            <motion.div
              key={label}
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              transition={{ delay: index * 0.07 }}
              className="relative rounded-3xl border border-zinc-200 bg-zinc-50 p-5"
            >
              <div className="mb-8 flex items-center justify-between">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-zinc-950 text-white">
                  <Icon className="h-6 w-6" />
                </div>
                <span className="text-sm font-black text-red-600">0{index + 1}</span>
              </div>
              <h3 className="text-lg font-black leading-tight">{label}</h3>
              {index < pathway.length - 1 && <ArrowRight className="absolute -right-3 top-1/2 z-10 hidden h-6 w-6 text-red-500 lg:block" />}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ZenroSelect() {
  return (
    <section className="relative overflow-hidden bg-zinc-50 px-4 py-20 sm:px-6 lg:px-8">
      <JapanMotif />
      <div className="relative mx-auto grid max-w-7xl gap-10 lg:grid-cols-[.9fr_1.1fr]">
        <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
          <p className="mb-3 text-sm font-black uppercase tracking-[0.18em] text-red-600">Zenro Select</p>
          <h2 className="text-4xl font-black leading-tight text-zinc-950 lg:text-5xl">Exclusive Career Webinars For Serious Japan Aspirants</h2>
          <p className="mt-6 text-lg leading-8 text-zinc-600">
            Zenro Select is the premium student ecosystem for curated webinars, mentor guidance, Japan career preparation sessions, and selected opportunity updates.
          </p>
          <div className="mt-8 rounded-3xl bg-white p-5 shadow-soft">
            <p className="font-black">Designed for serious students only</p>
            <p className="mt-2 text-sm leading-7 text-zinc-600">
              Students get structured exposure to work in Japan topics, career pathways, skill tests, culture, interviews, documents and sector specific opportunities.
            </p>
          </div>
        </motion.div>
        <div className="grid gap-4 sm:grid-cols-2">
          {selectFeatures.map((feature, index) => (
            <motion.div
              key={feature}
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              transition={{ delay: index * 0.07 }}
              className="rounded-3xl border border-zinc-200 bg-white p-6 shadow-soft"
            >
              <Check className="mb-5 h-6 w-6 text-red-600" />
              <h3 className="text-lg font-black">{feature}</h3>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function WhoFor() {
  return (
    <section className="bg-white px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          eyebrow="Who This Is For"
          title="Built For People Who Want Japanese To Become A Career Skill"
          text="Zenro is for learners who want structure, mentorship, culture readiness and a practical roadmap toward Japan opportunities."
        />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {audiences.map(([label, Icon], index) => (
            <motion.div
              key={label}
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              transition={{ delay: index * 0.06 }}
              className="flex items-center gap-4 rounded-3xl border border-zinc-200 bg-zinc-50 p-5 transition hover:border-red-200 hover:bg-white hover:shadow-soft"
            >
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white text-red-600 shadow-sm">
                <Icon className="h-6 w-6" />
              </div>
              <p className="text-lg font-black">{label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Stories() {
  return (
    <section id="stories" className="relative overflow-hidden bg-zinc-950 px-4 py-20 text-white sm:px-6 lg:px-8">
      <JapanMotif dark />
      <div className="relative mx-auto max-w-7xl">
        <SectionHeader
          light
          eyebrow="Success Stories"
          title="Real Students. Real Interactions. Real Japan Readiness."
          text="A premium pathway should feel visible. Watch student testimonials, interaction moments, mentor-led sessions, and Japan network credibility from inside the Zenro ecosystem."
        />
        <div className="grid items-center gap-8 lg:grid-cols-[1.15fr_.85fr]">
          <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
            <MediaCarousel />
          </motion.div>

          <div className="grid gap-4">
            {stories.map((story, index) => (
              <motion.div
                key={story.name}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                transition={{ delay: index * 0.08 }}
                className="rounded-3xl border border-white/10 bg-white/[0.07] p-5 backdrop-blur transition hover:bg-white/[0.1]"
              >
                <div className="mb-4 flex gap-1 text-amber-300">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-current" />
                  ))}
                </div>
                <p className="text-base font-semibold leading-7 text-zinc-100">"{story.quote}"</p>
                <div className="mt-5 border-t border-white/10 pt-4">
                  <p className="font-black">{story.name}</p>
                  <p className="text-sm text-zinc-400">{story.role}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function JulyIntake() {
  return (
    <section className="bg-white px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl overflow-hidden rounded-[2rem] bg-zinc-950 p-7 text-white shadow-glow sm:p-10 lg:p-14">
        <div className="grid items-center gap-10 lg:grid-cols-[1.1fr_.9fr]">
          <div>
            <p className="mb-3 text-sm font-black uppercase tracking-[0.18em] text-red-200">July Intake</p>
            <h2 className="text-4xl font-black leading-tight sm:text-5xl">Admissions Open For July Intake</h2>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-zinc-300">
              Seats are limited and batch allocation will be done after seat booking. Start with a ₹5,000 seat block and complete the remaining fee within 30 days to confirm enrollment.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <PrimaryButton dark onClick={() => scrollToId("contact")}>Block Your Seat</PrimaryButton>
              <OutlineButton icon={MessageCircle} onClick={() => scrollToId("contact")}>Talk To Counsellor</OutlineButton>
            </div>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {[
              ["₹5,000", "Seat blocking amount"],
              ["30 days", "Balance payment window"],
              ["Live online", "Class format"],
              ["Limited", "Seats per batch"]
            ].map(([value, label]) => (
              <div key={label} className="rounded-3xl border border-white/10 bg-white/10 p-5">
                <p className="text-3xl font-black">{value}</p>
                <p className="mt-2 text-sm font-semibold text-zinc-300">{label}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="mt-10 border-t border-white/10 pt-8">
          <p className="mb-4 text-sm font-black uppercase tracking-[0.18em] text-red-200">Direct Pay Options</p>
          <div className="grid gap-4 md:grid-cols-3">
            {paymentOptions.map(([name, text, Icon]) => (
              <div key={name} className="rounded-3xl border border-white/10 bg-white/10 p-5">
                <Icon className="mb-4 h-7 w-7 text-red-200" />
                <p className="text-lg font-black">{name}</p>
                <p className="mt-2 text-sm leading-6 text-zinc-300">{text}</p>
              </div>
            ))}
          </div>
          <p className="mt-4 text-xs leading-6 text-zinc-400">
            Payment links and financing options are subject to provider availability, approval and applicable terms.
          </p>
        </div>
      </div>
    </section>
  );
}

function FAQ() {
  const [active, setActive] = useState(0);

  return (
    <section id="faq" className="bg-zinc-50 px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-4xl">
        <SectionHeader eyebrow="FAQ" title="Clear Answers Before You Apply" />
        <div className="space-y-3">
          {faqs.map((item, index) => (
            <div key={item.q} className="overflow-hidden rounded-3xl border border-zinc-200 bg-white">
              <button onClick={() => setActive(active === index ? -1 : index)} className="flex w-full items-center justify-between gap-4 p-5 text-left">
                <span className="text-base font-black sm:text-lg">{item.q}</span>
                <ChevronDown className={`h-5 w-5 shrink-0 transition ${active === index ? "rotate-180 text-red-600" : "text-zinc-400"}`} />
              </button>
              {active === index && <p className="px-5 pb-5 text-sm leading-7 text-zinc-600 sm:text-base">{item.a}</p>}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function LeadForm() {
  return (
    <section id="contact" className="bg-white px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[.95fr_1.05fr]">
        <div>
          <p className="mb-3 text-sm font-black uppercase tracking-[0.18em] text-red-600">Book Free Counselling</p>
          <h2 className="text-4xl font-black leading-tight text-zinc-950 sm:text-5xl">Find Your Right Japan Pathway Before You Enroll</h2>
          <p className="mt-6 text-lg leading-8 text-zinc-600">
            If your goal is only to learn Japanese as a hobby, there are many language institutes. If you want Japanese to become a career skill, Zenro gives you a more complete pathway.
          </p>
          <div className="mt-8 space-y-3">
            {["Language training", "Career webinars", "Mentor guidance", "Profile building", "Possible interview access after eligibility"].map((item) => (
              <div key={item} className="flex items-center gap-3">
                <Check className="h-5 w-5 text-red-600" />
                <span className="font-semibold text-zinc-700">{item}</span>
              </div>
            ))}
          </div>
        </div>

        <form className="rounded-[2rem] border border-zinc-200 bg-zinc-50 p-5 shadow-soft sm:p-7">
          <div className="grid gap-4 sm:grid-cols-2">
            {[
              ["Name", "text"],
              ["Phone number", "tel"],
              ["Current city", "text"],
              ["Current profile", "text"]
            ].map(([label, type]) => (
              <label key={label} className="grid gap-2">
                <span className="text-sm font-bold text-zinc-700">{label}</span>
                <input type={type} className="h-12 rounded-2xl border border-zinc-200 bg-white px-4 outline-none transition focus:border-red-400 focus:ring-4 focus:ring-red-100" />
              </label>
            ))}
          </div>
          <label className="mt-4 grid gap-2">
            <span className="text-sm font-bold text-zinc-700">Have you studied Japanese before?</span>
            <select className="h-12 rounded-2xl border border-zinc-200 bg-white px-4 outline-none transition focus:border-red-400 focus:ring-4 focus:ring-red-100">
              <option>No, I am a beginner</option>
              <option>Yes, I know N5 basics</option>
              <option>Yes, I have completed N5</option>
              <option>Yes, I have completed N4 or above</option>
            </select>
          </label>
          <label className="mt-4 grid gap-2">
            <span className="text-sm font-bold text-zinc-700">Main goal</span>
            <select className="h-12 rounded-2xl border border-zinc-200 bg-white px-4 outline-none transition focus:border-red-400 focus:ring-4 focus:ring-red-100">
              <option>Learn Japanese</option>
              <option>Work in Japan</option>
              <option>Career growth</option>
              <option>Not sure, need counselling</option>
            </select>
          </label>
          <button type="button" className="mt-6 flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-zinc-950 px-6 text-sm font-black text-white transition hover:bg-red-700">
            Submit Counselling Request <ArrowRight className="h-4 w-4" />
          </button>
          <p className="mt-4 text-xs leading-6 text-zinc-500">
            Zenro provides language training, career readiness support, and possible employer interview access for eligible candidates.
          </p>
        </form>
      </div>
    </section>
  );
}

function Disclaimer() {
  return (
    <section className="bg-zinc-100 px-4 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl rounded-3xl border border-zinc-200 bg-white p-6">
        <div className="flex flex-col gap-4 sm:flex-row">
          <ShieldCheck className="h-7 w-7 shrink-0 text-red-600" />
          <div>
            <h2 className="text-lg font-black text-zinc-950">Important Disclaimer</h2>
            <p className="mt-2 text-sm leading-7 text-zinc-600">
              Zenro provides language training, career readiness support, and possible employer interview access for eligible candidates. Zenro does not guarantee jobs. Final selection depends on employer requirements, language level, skill eligibility, documentation, interview performance, visa rules, and other applicable conditions.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-zinc-950 px-4 py-16 text-white sm:px-6 lg:px-8">
      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[1fr_auto]">
        <div>
          <div className="flex items-center gap-3">
            <img src="/zenro-logo.png" alt="Zenro" className="h-11 w-11 rounded-full object-contain" />
            <div>
              <p className="text-xl font-black">ZENRO</p>
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-zinc-400">Learn Japanese. Prepare for Japan.</p>
            </div>
          </div>
          <h2 className="mt-8 max-w-2xl text-3xl font-black leading-tight sm:text-4xl">
            Start Japanese with clarity, structure, and a real Japan career pathway.
          </h2>
        </div>
        <div className="flex flex-col justify-end gap-3 sm:flex-row lg:flex-col">
          <PrimaryButton dark onClick={() => scrollToId("contact")}>Book Free Counselling</PrimaryButton>
          <OutlineButton onClick={() => scrollToId("programs")}>Download Brochure</OutlineButton>
        </div>
      </div>
      <div className="mx-auto mt-12 flex max-w-7xl flex-col justify-between gap-4 border-t border-white/10 pt-6 text-sm text-zinc-500 sm:flex-row">
        <p>© 2026 Zenro. July Intake admissions.</p>
        <p>Career readiness support is eligibility based and not automatic placement.</p>
      </div>
    </footer>
  );
}

export default function App() {
  return (
    <main className="min-h-screen overflow-hidden">
      <Navbar />
      <Hero />
      <WhyJapan />
      <WhyZenro />
      <TrustSection />
      <Programs />
      <CareerPathway />
      <ZenroSelect />
      <WhoFor />
      <Stories />
      <JulyIntake />
      <FAQ />
      <LeadForm />
      <Disclaimer />
      <Footer />
    </main>
  );
}

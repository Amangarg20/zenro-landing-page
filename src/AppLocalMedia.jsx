import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Award,
  BookOpen,
  BriefcaseBusiness,
  Check,
  ChevronDown,
  CircleDollarSign,
  CreditCard,
  ClipboardCheck,
  Clock3,
  Download,
  Factory,
  FileCheck2,
  Globe2,
  GraduationCap,
  Handshake,
  Heart,
  Languages,
  Mail,
  MapPin,
  Menu,
  MessageCircle,
  Mic2,
  Phone,
  PlayCircle,
  Send,
  ShieldCheck,
  Sparkles,
  Star,
  Target,
  User,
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
  "Japan Career Workshops"
];

const whyJapaneseSlides = [
  {
    title: "Why learn Japanese?",
    kicker: "Language advantage",
    icon: Languages,
    text: "Japanese gives learners a rare skill that signals discipline, global intent, and readiness for cross-cultural work."
  },
  {
    title: "Career opportunities",
    kicker: "Japan readiness",
    icon: BriefcaseBusiness,
    text: "Japanese can open awareness of roles across skilled sectors, hospitality, IT, manufacturing, care, services, and business support."
  },
  {
    title: "Business with Japan",
    kicker: "Global collaboration",
    icon: Globe2,
    text: "Japanese language helps professionals work better with Japanese teams, companies, clients and cross-border business ecosystems."
  },
  {
    title: "Work culture advantage",
    kicker: "Professional growth",
    icon: ShieldCheck,
    text: "Learning Japanese introduces students to punctuality, structure, etiquette, accountability, and Japanese workplace expectations."
  },
  {
    title: "Japanese teacher support",
    kicker: "Guided learning",
    icon: GraduationCap,
    text: "Structured trainer guidance, speaking practice and culture orientation help students move beyond self-study into confident learning."
  },
  {
    title: "Personal confidence",
    kicker: "Communication skill",
    icon: Mic2,
    text: "Japanese speaking practice builds confidence for introductions, interviews, workplace interaction, and daily communication."
  }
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
  "Japan career workshops",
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
    name: "N4 Foundation",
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
      "Curated Zenro Select workshops"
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
    name: "N5 + N4 + Career Readiness Program",
    price: "₹39,999-₹44,999",
    duration: "10 months",
    hours: "N5 + N4 + Career Readiness Track",
    trainer: "Indian, native and mentor support",
    bestFor: "Serious students who want Japanese language plus Japan career preparation",
    accent: "from-amber-500 via-red-500 to-emerald-600",
    featured: true,
    highlights: [
      "N5 + N4 + Career Readiness Track",
      "Native Japanese trainer exposure",
      "Curated Zenro Select career workshops",
      "Career mentor support and profile building",
      "Block your seat with ₹5,000",
      "Possible employer interview access for eligible candidates"
    ]
  }
];

const recruiterLogos = [
  ["Toyota", "/recruiters/toyota.png", "Automotive"],
  ["Honda", "/recruiters/honda.png", "Automotive"],
  ["Suzuki", "/recruiters/suzuki.png", "Automotive"],
  ["Nissan", "/recruiters/nissan.png", "Automotive"],
  ["Denso", "/recruiters/denso.png", "Mobility tech"],
  ["Mitsubishi Heavy Industries", "/recruiters/mitsubishi.png", "Engineering"],
  ["FANUC", "/recruiters/fanuc.png", "Robotics"],
  ["Komatsu", "/recruiters/komatsu.png", "Manufacturing"],
  ["Ajinomoto", "/recruiters/ajinomoto.png", "Food industry"],
  ["Aeon", "/recruiters/aeon.png", "Retail"],
  ["Uniqlo", "/recruiters/uniqlo.png", "Retail"],
  ["Shimizu", "/recruiters/shimizu.png", "Construction"],
  ["Kajima", "/recruiters/kajima.png", "Construction"],
  ["Taisei", "/recruiters/taisei.png", "Construction"],
  ["Mazda", "/recruiters/mazda.png", "Automotive"],
  ["Nichi Gakkan", "/recruiters/nichi-gakkan.png", "Healthcare services"]
];

const moreRecruiters = [
  "Hitachi",
  "Panasonic",
  "Sony",
  "Toshiba",
  "Fujitsu",
  "NEC",
  "Rakuten",
  "SoftBank",
  "Fast Retailing",
  "Recruit",
  "Benesse Style Care",
  "Saitoshi"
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
  "Curated work in Japan workshops",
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

const googleReviews = [
  {
    name: "Vaibhav Attri",
    time: "16 weeks ago",
    text: "Zenro has been very helpful and accommodating. Varsha mam is an amazing Japanese tutor. Best option for someone trying to build a future in Japan."
  },
  {
    name: "Mohamed",
    time: "18 weeks ago",
    text: "A professional and dedicated institute with people who support you at each step. Zenro felt reachable, supportive and structured throughout my journey."
  },
  {
    name: "Suman Kumar",
    time: "18 weeks ago",
    text: "The Zenro team helps students with patience and support. Varsha sensei explains the subject in a way that is easy to understand for serious learners."
  },
  {
    name: "Kamal Gera",
    time: "18 weeks ago",
    text: "A well-organized institute with experienced faculty and a structured approach to Japanese language learning. The environment is positive and focused on quality education."
  },
  {
    name: "Manidhar Rao",
    time: "18 weeks ago",
    text: "The structured lessons on Hiragana, Katakana and Kanji were clear and engaging. Zenro gives learners a strong platform to begin their Japan career preparation."
  },
  {
    name: "Hamdan Akhter",
    time: "18 weeks ago",
    text: "The transition from beginner level to understanding basic grammar and Kanji was smoother than expected. The instructors also share insights into Japanese work culture."
  },
  {
    name: "Vyshnav A K",
    time: "19 weeks ago",
    text: "Very good institution for learning Japanese. The mentors are supportive, explain clearly and the team provides continuous guidance to students."
  },
  {
    name: "Dhikil Ravindran",
    time: "19 weeks ago",
    text: "Zenro helped me prepare for my Japan opportunity with a process that was easy to follow, including interview confidence and step-by-step support."
  }
];

const mediaStories = [
  {
    type: "image",
    src: "/zenro-moments/placed-candidates.jpg",
    title: "Visa Milestone",
    label: "Candidates holding their Japan visa documents"
  },
  {
    type: "image",
    src: "/zenro-moments/candidate-received-in-japan.jpg",
    title: "Arrival Support",
    label: "Candidate received by the Japan team"
  },
  {
    type: "image",
    src: "/zenro-moments/dhikil-japan-restaurant.jpg",
    title: "Life In Japan",
    label: "A placed candidate settling into Japan"
  },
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
    src: "/zenro-moments/students-founder-interaction.png",
    title: "Founder Interaction",
    label: "Students interacting with Zenro mentors and leadership"
  }
];

const realMoments = [
  {
    title: "Japan Team Visit",
    text: "Real interactions between Zenro students, trainers, and visiting Japan-side stakeholders.",
    src: "/zenro-moments/japan-team-india-session.jpg",
    tag: "Network credibility",
    className: "lg:col-span-2"
  },
  {
    title: "World-Class Simulator Training",
    text: "Hands-on exposure helps candidates understand workplace expectations beyond classroom learning.",
    src: "/zenro-moments/world-class-simulator-training.jpg",
    tag: "Practical readiness",
    className: ""
  },
  {
    title: "Student & Founder Interaction",
    text: "Guided conversations help students connect their goals with a practical Japan preparation roadmap.",
    src: "/zenro-moments/students-founder-interaction.png",
    tag: "Mentor access",
    className: ""
  },
  {
    title: "Auto Technician Exposure",
    text: "Career-focused training moments bring the Japan pathway closer to real work environments.",
    src: "/zenro-moments/zenro-team-auto-technicians.jpg",
    tag: "Skill pathway",
    className: ""
  },
  {
    title: "India-Japan Collaboration",
    text: "The Zenro ecosystem is built around language, culture, process, and cross-border readiness.",
    src: "/zenro-moments/india-japan-flags-office.jpg",
    tag: "Japan connect",
    className: "lg:col-span-2"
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
    a: "No. Zenro offers Japanese language training along with career readiness support, mentor guidance, curated workshops, profile building and Japan pathway awareness."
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
    a: "Students can block a July Intake seat with ₹5,000. The launch scholarship price is ₹44,999/-."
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

const quizQuestions = [
  {
    q: "Which kind of future excites you most?",
    options: ["Living independently abroad", "Earning a stronger income", "Building a global career", "Supporting family financially"]
  },
  {
    q: "Which environment would you enjoy working in?",
    options: ["Fast-paced production environment", "Professional office setup", "Customer-facing hospitality role", "Hands-on technical workspace"]
  },
  {
    q: "Pick a Japanese city vibe",
    options: ["Tokyo — ambitious & energetic", "Osaka — friendly & lively", "Hokkaido — calm & peaceful", "Kyoto — disciplined & traditional"]
  },
  {
    q: "What motivates you the MOST?",
    options: ["Better income", "International exposure", "Career growth", "A fresh start"]
  },
  {
    q: "If you got the right opportunity in Japan, how soon would you want to begin?",
    options: ["Immediately", "Within 3 months", "Exploring options", "Just curious for now"]
  },
  {
    q: "Which statement sounds most like you?",
    options: ["I want a bigger future", "I’m ready to work hard for growth", "I want to challenge myself", "I don’t want an average life"]
  }
];

const processingMessages = ["Matching opportunities…", "Building your insights…", "Preparing recommendations…"];

const resourceCards = [
  ["Japan Preparation Roadmap", BookOpen],
  ["Industry Insights", Factory],
  ["Career Pathways", BriefcaseBusiness],
  ["Student Success Stories", Heart],
  ["Interview Preparation Tips", Mic2]
];

const LEAD_STORAGE_KEY = "zenro_july_intake_leads";
const BROCHURE_URL = "/brochure.pdf";

function saveLeadLocally(lead) {
  const existing = JSON.parse(window.localStorage.getItem(LEAD_STORAGE_KEY) || "[]");
  window.localStorage.setItem(LEAD_STORAGE_KEY, JSON.stringify([lead, ...existing]));
}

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
  const line = dark ? "bg-white/15" : "bg-zinc-900/12";
  const petal = dark ? "bg-red-200/45" : "bg-red-200/65";
  const sun = dark ? "bg-red-500/20" : "bg-red-500/10";
  const mountain = dark ? "bg-white/[0.075]" : "bg-zinc-950/[0.055]";
  const snow = dark ? "bg-red-100/20" : "bg-red-100/80";

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className={`absolute right-[-5rem] top-20 h-72 w-72 rounded-full ${sun} blur-sm`} />
      <div className={`absolute right-[-4.5rem] top-20 h-72 w-72 rounded-full border ${dark ? "border-red-100/20" : "border-red-200/60"}`} />
      <div className={`absolute bottom-0 left-[-6rem] h-56 w-[34rem] ${mountain}`} style={{ clipPath: "polygon(50% 0, 100% 100%, 0 100%)" }} />
      <div className={`absolute bottom-0 left-[7rem] h-36 w-72 ${snow}`} style={{ clipPath: "polygon(50% 0, 100% 100%, 0 100%)" }} />
      <div className={`absolute bottom-0 left-[13.5rem] h-16 w-28 ${dark ? "bg-white/20" : "bg-white/80"}`} style={{ clipPath: "polygon(50% 0, 72% 100%, 28% 100%)" }} />
      <div className={`absolute left-[-4rem] top-20 h-64 w-64 rounded-full border ${dark ? "border-white/10" : "border-zinc-950/10"}`} />
      <div className={`absolute left-[-2rem] top-28 h-48 w-48 rounded-full border ${dark ? "border-white/10" : "border-zinc-950/10"}`} />
      {[10, 22, 35, 51, 67, 80, 91].map((left, index) => (
        <span
          key={left}
          className={`absolute h-4 w-2 rounded-full ${petal} shadow-sm`}
          style={{
            left: `${left}%`,
            top: `${12 + (index % 5) * 14}%`,
            transform: `rotate(${25 + index * 19}deg)`
          }}
        />
      ))}
      <div className={`absolute left-8 top-1/3 h-px w-28 ${line}`} />
      <div className={`absolute right-16 bottom-1/3 h-px w-36 ${line}`} />
      <div className={`absolute right-10 top-1/2 h-px w-24 ${line}`} />
    </div>
  );
}

function JapanLandmarkBackdrop() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="absolute bottom-0 right-[4%] hidden h-[23rem] w-[23rem] rounded-full bg-red-500/14 blur-sm lg:block" />
      <div className="absolute bottom-0 right-[8%] hidden h-72 w-80 bg-white/10 lg:block" style={{ clipPath: "polygon(50% 0, 100% 100%, 0 100%)" }} />
      <div className="absolute bottom-0 right-[16%] hidden h-28 w-32 bg-red-100/18 lg:block" style={{ clipPath: "polygon(50% 0, 72% 100%, 28% 100%)" }} />
      <div className="absolute bottom-0 left-[6%] h-72 w-28 opacity-35">
        <div className="absolute bottom-0 left-1/2 h-64 w-2 -translate-x-1/2 bg-red-500/70" />
        <div className="absolute bottom-20 left-1/2 h-28 w-24 -translate-x-1/2 border-x-4 border-red-500/70" style={{ clipPath: "polygon(50% 0, 100% 100%, 0 100%)" }} />
        <div className="absolute bottom-44 left-1/2 h-16 w-16 -translate-x-1/2 border-x-4 border-red-500/70" style={{ clipPath: "polygon(50% 0, 100% 100%, 0 100%)" }} />
        <div className="absolute bottom-10 left-0 h-2 w-28 bg-red-500/70" />
        <div className="absolute bottom-36 left-3 h-2 w-24 bg-red-500/70" />
      </div>
      <div className="absolute bottom-0 left-0 right-0 h-40 opacity-30">
        {[0, 12, 24, 36, 48, 60, 72, 84, 96].map((left) => (
          <span key={left} className="absolute bottom-0 h-36 w-px rotate-45 bg-white/25" style={{ left: `${left}%` }} />
        ))}
        {[6, 18, 30, 42, 54, 66, 78, 90].map((left) => (
          <span key={left} className="absolute bottom-0 h-36 w-px -rotate-45 bg-white/18" style={{ left: `${left}%` }} />
        ))}
      </div>
    </div>
  );
}

function SakuraDivider({ dark = false }) {
  const petalColor = dark ? "bg-red-200/35" : "bg-red-300/45";
  const lineColor = dark ? "from-transparent via-white/15 to-transparent" : "from-transparent via-red-200/70 to-transparent";

  return (
    <div className={`relative h-20 overflow-hidden ${dark ? "bg-zinc-950" : "bg-white"}`}>
      <div className={`absolute left-1/2 top-1/2 h-px w-[86%] -translate-x-1/2 bg-gradient-to-r ${lineColor}`} />
      {[9, 18, 31, 44, 57, 70, 83, 92].map((left, index) => (
        <motion.span
          key={left}
          className={`absolute h-5 w-3 rounded-full ${petalColor}`}
          style={{ left: `${left}%`, top: `${18 + (index % 3) * 13}px` }}
          animate={{ y: [0, 8, 0], rotate: [index * 18, index * 18 + 18, index * 18] }}
          transition={{ duration: 4.5, repeat: Infinity, delay: index * 0.18, ease: "easeInOut" }}
        />
      ))}
      <div className={`absolute left-1/2 top-1/2 h-10 w-10 -translate-x-1/2 -translate-y-1/2 rounded-full ${dark ? "bg-white" : "bg-white"} shadow-soft`}>
        <div className="absolute left-1/2 top-1/2 h-5 w-5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-red-600" />
      </div>
    </div>
  );
}

function SilkDivider() {
  return (
    <div className="relative isolate overflow-hidden bg-[#fbfaf7] px-4 py-12 sm:px-6 lg:px-8">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_1px_1px,rgba(190,18,60,.16)_1px,transparent_0)] bg-[size:20px_20px] opacity-25" />
      <div className="absolute left-0 top-0 h-full w-1/3 bg-gradient-to-r from-red-50 via-white to-transparent" />
      <div className="absolute right-[-6rem] top-1/2 h-56 w-56 -translate-y-1/2 rounded-full bg-red-100/60" />
      <div className="relative mx-auto flex max-w-7xl items-center justify-between gap-8">
        <p className="hidden [writing-mode:vertical-rl] text-4xl font-black tracking-[0.22em] text-zinc-950/10 md:block">
          日本への準備
        </p>
        <div className="relative h-28 flex-1 overflow-hidden rounded-[2rem] border border-red-100 bg-white shadow-soft">
          <motion.div
            className="absolute inset-y-0 left-0 w-[38%] rounded-r-[4rem] bg-gradient-to-r from-red-700 via-red-500 to-red-200"
            animate={{ x: [0, 18, 0] }}
            transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.div
            className="absolute inset-y-0 left-[32%] w-[32%] rounded-r-[4rem] bg-gradient-to-r from-zinc-950 via-zinc-800 to-zinc-500"
            animate={{ x: [0, -12, 0] }}
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/70 to-white" />
          <div className="absolute inset-y-0 right-6 flex items-center">
            <p className="text-xs font-black uppercase tracking-[0.22em] text-red-700">India x Japan</p>
          </div>
        </div>
        <div className="hidden h-16 w-16 shrink-0 rounded-full bg-white p-3 shadow-soft sm:block">
          <div className="h-full w-full rounded-full bg-red-600" />
        </div>
      </div>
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

function ScrollingImageRail({ slides = whyJapaneseSlides }) {
  return (
    <div className="relative overflow-hidden rounded-[2rem] border border-zinc-200 bg-white p-3 shadow-soft">
      <motion.div
        className="flex gap-3"
        animate={{ x: ["0%", "-50%"] }}
        transition={{ duration: 22, repeat: Infinity, ease: "linear" }}
      >
        {[...slides, ...slides].map((slide, index) => (
          <div key={`${slide.title}-${index}`} className="relative h-[27rem] w-[21rem] shrink-0 overflow-hidden rounded-[1.5rem] bg-zinc-950 sm:w-[24rem]">
            <img src={slide.image} alt={slide.title} className="h-full w-full object-cover opacity-90" />
            <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/35 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-5 text-white">
              <p className="text-xs font-black uppercase tracking-[0.2em] text-red-200">{slide.kicker}</p>
              <h3 className="mt-2 text-2xl font-black">{slide.title}</h3>
              <p className="mt-2 text-sm font-semibold leading-6 text-zinc-300">{slide.text}</p>
            </div>
          </div>
        ))}
      </motion.div>
    </div>
  );
}

function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-zinc-950/85 backdrop-blur-xl">
      <nav className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <button onClick={() => scrollToId("top")} className="flex items-center gap-4">
          <img src="/zenro-logo.png" alt="Zenro" className="h-12 w-12 rounded-full object-contain" />
          <div className="flex items-center gap-3 text-left">
            <p className="text-2xl font-black tracking-tight text-white">ZENRO</p>
            <div className="hidden items-center gap-1 sm:flex" aria-label="India and Japan">
              <span className="flex h-5 w-5 overflow-hidden rounded-full border border-white/30">
                <span className="h-full w-1/3 bg-orange-500" />
                <span className="h-full w-1/3 bg-white" />
                <span className="h-full w-1/3 bg-emerald-600" />
              </span>
              <span className="grid h-5 w-5 place-items-center rounded-full border border-white/30 bg-white">
                <span className="h-2.5 w-2.5 rounded-full bg-red-600" />
              </span>
            </div>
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
          <PrimaryButton dark onClick={() => scrollToId("contact")}>Check Your Eligibility</PrimaryButton>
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
            <PrimaryButton dark onClick={() => scrollToId("contact")}>Check Your Eligibility</PrimaryButton>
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
      <JapanLandmarkBackdrop />
      <div className="absolute inset-0 opacity-70">
        <div className="absolute left-1/2 top-0 h-[560px] w-[560px] -translate-x-1/2 rounded-full bg-red-600/20 blur-3xl" />
        <div className="absolute right-0 top-24 h-80 w-80 rounded-full bg-emerald-500/10 blur-3xl" />
        <div className="absolute left-0 bottom-0 h-72 w-72 rounded-full bg-amber-400/10 blur-3xl" />
      </div>
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,.055)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.055)_1px,transparent_1px)] bg-[size:72px_72px] [mask-image:linear-gradient(to_bottom,black,transparent)]" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 pb-20 sm:px-6 lg:grid-cols-[.82fr_1.18fr] lg:px-8 lg:pb-28">
        <motion.div variants={fadeUp} initial="hidden" animate="visible" transition={{ duration: 0.65 }}>
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/10 px-4 py-2 text-sm font-bold text-red-100 backdrop-blur">
            <Sparkles className="h-4 w-4 text-red-300" />
            July Intake Now Open
          </div>
          <div className="mb-7 flex max-w-xl items-center gap-4 rounded-3xl border border-red-200/20 bg-white/[0.07] p-4 backdrop-blur">
            <div className="relative flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-white shadow-lg">
              <span className="h-7 w-7 rounded-full bg-red-600" />
            </div>
            <div>
              <p className="text-xs font-black uppercase tracking-[0.2em] text-red-200">Japan Readiness Ecosystem</p>
              <p className="mt-1 text-sm font-semibold leading-6 text-zinc-300">
                Language, culture, mentorship and career preparation in one guided pathway.
              </p>
            </div>
          </div>
          <h1 className="max-w-4xl text-5xl font-black leading-[1.02] sm:text-6xl lg:text-7xl">
            Learn Japanese With A Japan Career Pathway
          </h1>
          <p className="mt-7 max-w-2xl text-lg leading-8 text-zinc-300 sm:text-xl">
            Join Zenro’s July Intake and start your Japanese journey with live classes, native trainer exposure, career workshops, mentor guidance, and structured career readiness support.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <PrimaryButton dark onClick={() => scrollToId("contact")}>Check Your Eligibility</PrimaryButton>
            <OutlineButton onClick={() => scrollToId("contact")}>Download Brochure</OutlineButton>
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

function WhyLearnJapanese() {
  return (
    <section className="relative overflow-hidden bg-[#fbfaf7] px-4 py-20 sm:px-6 lg:px-8">
      <JapanMotif />
      <div className="relative mx-auto max-w-7xl">
        <SectionHeader
          eyebrow="Why Learn Japanese?"
          title="A Language Skill That Builds Career, Business, And Cultural Advantage"
          text="Japanese is valuable because it connects communication, workplace culture, international collaboration, and long-term career readiness."
        />
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {whyJapaneseSlides.map(({ title, kicker, text, icon: Icon }, index) => (
            <motion.div
              key={title}
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.25 }}
              transition={{ delay: index * 0.06 }}
              className="group relative overflow-hidden rounded-3xl border border-zinc-200 bg-white p-6 shadow-soft transition duration-300 hover:-translate-y-1 hover:border-red-200"
            >
              <div className="absolute right-[-2rem] top-[-2rem] h-24 w-24 rounded-full bg-red-50 transition group-hover:bg-red-100" />
              <div className="relative mb-7 flex items-center justify-between gap-4">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-zinc-950 text-white">
                  <Icon className="h-7 w-7" />
                </div>
                <p className="text-right text-xs font-black uppercase tracking-[0.18em] text-red-600">{kicker}</p>
              </div>
              <h3 className="relative text-2xl font-black leading-tight text-zinc-950">{title}</h3>
              <p className="relative mt-4 text-sm leading-7 text-zinc-600">{text}</p>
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
    ["Japan-focused ecosystem", "Language, culture, workshops, speaking drills and profile work are connected into one readiness system.", Globe2],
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

function RealZenroMoments() {
  return (
    <section className="relative overflow-hidden bg-zinc-50 px-4 py-20 sm:px-6 lg:px-8">
      <JapanMotif />
      <div className="relative mx-auto max-w-7xl">
        <SectionHeader
          eyebrow="Real Zenro Moments"
          title="Proof You Can See, Not Just Promises You Read"
          text="A Japan pathway becomes more believable when students can see the people, training spaces, mentor conversations, and cross-border interactions behind it."
        />

        <div className="grid auto-rows-[22rem] gap-4 lg:grid-cols-4">
          {realMoments.map((moment, index) => (
            <motion.article
              key={moment.title}
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.25 }}
              transition={{ delay: index * 0.06 }}
              className={`group relative overflow-hidden rounded-[2rem] bg-zinc-950 shadow-soft ${moment.className}`}
            >
              <img
                src={moment.src}
                alt={moment.title}
                className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/35 to-transparent" />
              <div className="absolute left-5 right-5 top-5 flex items-center justify-between gap-4">
                <span className="rounded-full border border-white/15 bg-white/15 px-4 py-2 text-xs font-black uppercase tracking-[0.16em] text-white backdrop-blur">
                  {moment.tag}
                </span>
                <span className="grid h-10 w-10 place-items-center rounded-full bg-white text-red-600 shadow-lg">
                  <Check className="h-5 w-5" />
                </span>
              </div>
              <div className="absolute inset-x-0 bottom-0 p-5 text-white">
                <h3 className="text-2xl font-black leading-tight">{moment.title}</h3>
                <p className="mt-3 max-w-xl text-sm font-semibold leading-6 text-zinc-200">{moment.text}</p>
              </div>
            </motion.article>
          ))}
        </div>

        <div className="mt-6 grid gap-4 rounded-[2rem] border border-zinc-200 bg-white p-5 shadow-soft md:grid-cols-3">
          {[
            ["Training", "Hands-on learning environments and readiness exposure."],
            ["Mentorship", "Students meeting trainers, founders, and Japan-side stakeholders."],
            ["Transition", "Visible milestones from preparation to Japan arrival."]
          ].map(([title, text]) => (
            <div key={title} className="rounded-3xl bg-zinc-50 p-5">
              <p className="text-sm font-black uppercase tracking-[0.18em] text-red-600">{title}</p>
              <p className="mt-2 text-sm font-semibold leading-6 text-zinc-600">{text}</p>
            </div>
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
                  Zenro Flagship
                </div>
              )}
              <div className={`mb-5 h-2 rounded-full bg-gradient-to-r ${program.accent}`} />
              <h3 className="min-h-[58px] text-2xl font-black leading-tight">{program.name}</h3>
              <div className="mt-5">
                <p className="text-sm font-semibold opacity-70">Price</p>
                <p className="text-3xl font-black">{program.featured ? "₹44,999/-" : program.price}</p>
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
                Check Eligibility <ArrowRight className="h-4 w-4" />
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
          <h2 className="text-4xl font-black leading-tight text-zinc-950 lg:text-5xl">Exclusive Career Workshops For Serious Japan Aspirants</h2>
          <p className="mt-6 text-lg leading-8 text-zinc-600">
            Zenro Select is the premium student ecosystem for curated workshops, mentor guidance, Japan career preparation sessions, and selected opportunity updates.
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
          title="Student Milestones From Training To Japan"
          text="A premium pathway should feel visible. See candidate milestones, Japan arrival moments, student interactions, and readiness stories from inside the Zenro ecosystem."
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

function GoogleReviews() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActive((item) => (item + 1) % googleReviews.length);
    }, 5000);

    return () => window.clearInterval(timer);
  }, []);

  const featured = googleReviews[active];
  const visible = [
    googleReviews[active],
    googleReviews[(active + 1) % googleReviews.length],
    googleReviews[(active + 2) % googleReviews.length]
  ];

  return (
    <section className="relative overflow-hidden bg-white px-4 py-20 sm:px-6 lg:px-8">
      <JapanMotif />
      <div className="relative mx-auto max-w-7xl">
        <SectionHeader
          eyebrow="Google Reviews"
          title="Trusted By Serious Japan Aspirants"
          text="Student reviews highlight Zenro’s structured training, mentor support, Japanese language teaching, and guidance-led approach."
        />

        <div className="grid gap-6 lg:grid-cols-[.9fr_1.1fr]">
          <motion.div
            key={featured.name}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="rounded-[2rem] bg-zinc-950 p-7 text-white shadow-glow"
          >
            <div className="mb-6 flex items-center justify-between gap-4">
              <div>
                <p className="text-sm font-black uppercase tracking-[0.18em] text-red-200">Featured Review</p>
                <h3 className="mt-2 text-3xl font-black">{featured.name}</h3>
                <p className="mt-1 text-sm font-semibold text-zinc-400">{featured.time}</p>
              </div>
              <div className="grid h-14 w-14 place-items-center rounded-2xl bg-white text-xl font-black text-red-600">G</div>
            </div>
            <div className="mb-5 flex gap-1 text-amber-300">
              {Array.from({ length: 5 }).map((_, index) => (
                <Star key={index} className="h-5 w-5 fill-current" />
              ))}
            </div>
            <p className="text-xl font-semibold leading-9 text-zinc-100">"{featured.text}"</p>
            <p className="mt-8 text-sm leading-7 text-zinc-400">
              Reviews are paraphrased lightly for clarity and presentation while preserving the original student sentiment.
            </p>
          </motion.div>

          <div className="grid gap-4">
            {visible.map((review, index) => (
              <motion.button
                key={`${review.name}-${active}`}
                type="button"
                onClick={() => setActive(googleReviews.findIndex((item) => item.name === review.name))}
                initial={{ opacity: 0, x: 18 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.08 }}
                className="rounded-3xl border border-zinc-200 bg-zinc-50 p-5 text-left transition hover:border-red-200 hover:bg-white hover:shadow-soft"
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-lg font-black text-zinc-950">{review.name}</p>
                    <p className="mt-1 text-sm font-semibold text-zinc-500">{review.time}</p>
                  </div>
                  <div className="flex gap-0.5 text-amber-400">
                    {Array.from({ length: 5 }).map((_, star) => (
                      <Star key={star} className="h-4 w-4 fill-current" />
                    ))}
                  </div>
                </div>
                <p className="mt-4 text-sm leading-7 text-zinc-600">{review.text}</p>
              </motion.button>
            ))}
          </div>
        </div>

        <div className="mt-6 flex justify-center gap-2">
          {googleReviews.map((review, index) => (
            <button
              key={review.name}
              onClick={() => setActive(index)}
              className={`h-2 rounded-full transition-all ${active === index ? "w-8 bg-red-600" : "w-2 bg-zinc-300"}`}
              aria-label={`Show ${review.name} review`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function Recruiters() {
  return (
    <section className="relative overflow-hidden bg-zinc-950 px-4 py-20 text-white sm:px-6 lg:px-8">
      <JapanMotif dark />
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-red-300/40 to-transparent" />
      <div className="relative mx-auto max-w-7xl">
        <SectionHeader
          light
          eyebrow="Japan Employer Landscape"
          title="Top Recruiters In Japan"
          text="A pictographic look at major companies students commonly recognize while exploring Japan career pathways. This is an awareness section, not a placement partner or guaranteed interview list."
        />

        <div className="mb-8 grid gap-4 md:grid-cols-3">
          {[
            ["Automotive", "Toyota, Honda, Nissan, Suzuki, Mazda", BriefcaseBusiness],
            ["Engineering", "Denso, Mitsubishi, FANUC, Komatsu", Factory],
            ["Services", "Aeon, Uniqlo, Nichi Gakkan, Ajinomoto", Globe2]
          ].map(([title, text, Icon], index) => (
            <motion.div
              key={title}
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              transition={{ delay: index * 0.08 }}
              className="rounded-3xl border border-white/10 bg-white/[0.07] p-5 backdrop-blur"
            >
              <div className="mb-4 grid h-12 w-12 place-items-center rounded-2xl bg-white text-red-600">
                <Icon className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-black">{title}</h3>
              <p className="mt-2 text-sm font-semibold leading-6 text-zinc-300">{text}</p>
            </motion.div>
          ))}
        </div>

        <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.06] p-4 shadow-2xl backdrop-blur">
          <motion.div
            className="flex w-max gap-4"
            animate={{ x: ["0%", "-50%"] }}
            transition={{ duration: 34, repeat: Infinity, ease: "linear" }}
          >
            {[...recruiterLogos, ...recruiterLogos].map(([name, src, sector], index) => (
              <div
                key={`${name}-${index}`}
                className="group flex h-36 w-56 shrink-0 flex-col justify-between rounded-3xl border border-white/10 bg-white p-4 text-zinc-950 shadow-lg transition hover:-translate-y-1 hover:shadow-glow"
              >
                <div className="grid h-20 place-items-center">
                  <img src={src} alt={`${name} logo`} className="max-h-16 max-w-[10rem] object-contain" />
                </div>
                <div className="flex items-end justify-between gap-3 border-t border-zinc-100 pt-3">
                  <div>
                    <p className="text-sm font-black leading-tight">{name}</p>
                    <p className="mt-1 text-[11px] font-bold uppercase tracking-[0.16em] text-red-600">{sector}</p>
                  </div>
                  <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-zinc-950 text-white">
                    <Factory className="h-4 w-4" />
                  </span>
                </div>
              </div>
            ))}
          </motion.div>
        </div>

        <div className="mt-8 rounded-[2rem] border border-white/10 bg-white/[0.07] p-5 backdrop-blur">
          <div className="mb-4 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
            <div>
              <p className="text-sm font-black uppercase tracking-[0.18em] text-red-200">Many More</p>
              <h3 className="mt-1 text-2xl font-black">Recognized Japan employer names</h3>
            </div>
            <p className="max-w-lg text-sm font-semibold leading-6 text-zinc-300">
              Names shown here are for career awareness across automotive, IT, retail, hospitality, manufacturing and services.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            {moreRecruiters.map((name) => (
              <span key={name} className="rounded-full border border-white/10 bg-white px-4 py-2 text-sm font-black text-zinc-950">
                {name}
              </span>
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
              Seats are limited and batch allocation will be done after seat booking. Launch scholarship price: ₹44,999/-. Block your July Intake seat with ₹5,000.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <PrimaryButton dark onClick={() => scrollToId("contact")}>Block Your Seat</PrimaryButton>
              <OutlineButton icon={MessageCircle} onClick={() => scrollToId("contact")}>Talk To Counsellor</OutlineButton>
            </div>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {[
              ["₹5,000", "Seat blocking amount"],
              ["₹44,999/-", "Launch scholarship price"],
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
  const [open, setOpen] = useState(false);
  const [step, setStep] = useState("quiz");
  const [activeQuestion, setActiveQuestion] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [processingIndex, setProcessingIndex] = useState(0);
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [submittedLead, setSubmittedLead] = useState(null);
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    city: ""
  });

  const progress = Math.round(((activeQuestion + 1) / quizQuestions.length) * 100);

  useEffect(() => {
    if (step !== "processing") return undefined;

    const messageTimer = window.setInterval(() => {
      setProcessingIndex((item) => (item + 1) % processingMessages.length);
    }, 800);

    const finishTimer = window.setTimeout(() => {
      setStep("teaser");
    }, 2600);

    return () => {
      window.clearInterval(messageTimer);
      window.clearTimeout(finishTimer);
    };
  }, [step]);

  function startAssessment() {
    setOpen(true);
    setStep("quiz");
    setActiveQuestion(0);
    setAnswers([]);
    setProcessingIndex(0);
  }

  function chooseAnswer(option) {
    const nextAnswers = [...answers, option];
    setAnswers(nextAnswers);

    if (activeQuestion < quizQuestions.length - 1) {
      setActiveQuestion((item) => item + 1);
      return;
    }

    setStep("processing");
  }

  async function submitGuide(event) {
    event.preventDefault();
    if (!formData.name || !formData.phone || !formData.email || !formData.city) return;
    setSubmitting(true);
    setSubmitError("");

    const lead = {
      ...formData,
      source: "Zenro July Intake Landing Page",
      submittedAt: new Date().toISOString(),
      assessmentAnswers: answers,
      userAgent: window.navigator.userAgent
    };

    try {
      saveLeadLocally(lead);

      const endpoint = import.meta.env.VITE_LEAD_ENDPOINT;
      if (endpoint) {
        await fetch(endpoint, {
          method: "POST",
          headers: { "Content-Type": "text/plain;charset=utf-8" },
          body: JSON.stringify(lead)
        });
      }

      setSubmittedLead(lead);
      setSubmitted(true);
      setOpen(false);
      setFormData({ name: "", phone: "", email: "", city: "" });
    } catch (error) {
      setSubmitError("Something went wrong while saving your details. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  function downloadGuide() {
    const link = document.createElement("a");
    link.href = BROCHURE_URL;
    link.download = "zenro-july-intake-brochure.pdf";
    link.click();
  }

  return (
    <section id="contact" className="relative overflow-hidden bg-white px-4 py-20 sm:px-6 lg:px-8">
      <JapanMotif />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(220,38,38,.12),transparent_32%),radial-gradient(circle_at_80%_12%,rgba(16,185,129,.08),transparent_28%)]" />
      <div className="relative mx-auto max-w-7xl">
        <div className="mx-auto max-w-4xl text-center">
          <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
            <p className="mb-3 text-sm font-black uppercase tracking-[0.18em] text-red-600">Japan pathway finder</p>
            <h2 className="text-4xl font-black leading-tight text-zinc-950 sm:text-5xl">
              Find Your Perfect Japan Career Pathway
            </h2>
            <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-zinc-600">
              Answer a few quick questions to understand which Japan career direction could fit your goals, work style, and readiness.
            </p>
            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              <PrimaryButton onClick={startAssessment} icon={Sparkles}>Start Assessment</PrimaryButton>
              <OutlineButton icon={Download} onClick={startAssessment}>Download Brochure</OutlineButton>
            </div>
            <div className="mt-8 grid gap-3 sm:grid-cols-3">
              {[
                ["6", "guided questions"],
                ["0", "typing in quiz"],
                ["1", "career guide unlocked"]
              ].map(([value, label]) => (
                <div key={label} className="rounded-3xl border border-zinc-200 bg-white/75 p-4 shadow-soft backdrop-blur">
                  <p className="text-3xl font-black text-zinc-950">{value}</p>
                  <p className="mt-1 text-xs font-black uppercase tracking-[0.16em] text-red-600">{label}</p>
                </div>
              ))}
            </div>
            <div className="mx-auto mt-6 grid max-w-3xl gap-4 rounded-[2rem] border border-zinc-200 bg-white/80 p-4 text-left shadow-soft backdrop-blur sm:grid-cols-[8rem_1fr] sm:items-center">
              <img
                src="/zenro-moments/students-founder-interaction.png"
                alt="Students interacting with Zenro mentors"
                className="h-32 w-full rounded-[1.25rem] object-cover sm:h-28"
              />
              <div>
                <p className="text-xs font-black uppercase tracking-[0.18em] text-red-600">Human guidance</p>
                <p className="mt-2 text-lg font-black leading-tight text-zinc-950">
                  Built around real conversations with students, mentors, and career readiness teams.
                </p>
              </div>
            </div>
          </motion.div>
        </div>

        {submitted && (
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-12 overflow-hidden rounded-[2rem] border border-zinc-200 bg-zinc-950 p-6 text-white shadow-glow sm:p-8"
          >
            <div className="grid gap-8 lg:grid-cols-[.9fr_1.1fr] lg:items-center">
              <div className="relative min-h-72 overflow-hidden rounded-[1.5rem] border border-white/10 bg-white/[0.07] p-6">
                <div className="absolute right-6 top-6 h-28 w-28 rounded-full bg-red-500/20 blur-2xl" />
                <motion.div
                  animate={{ y: [0, -8, 0], rotate: [-1, 1, -1] }}
                  transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                  className="relative mx-auto mt-4 max-w-[14rem] rounded-3xl bg-white p-5 text-zinc-950 shadow-2xl"
                >
                  <div className="mb-5 h-2 rounded-full bg-gradient-to-r from-red-600 via-zinc-950 to-red-300" />
                  <p className="text-xs font-black uppercase tracking-[0.2em] text-red-600">Zenro Guide</p>
                  <h3 className="mt-4 text-3xl font-black leading-tight">Japan Career Pathways</h3>
                  <div className="mt-6 space-y-2">
                    <div className="h-2 rounded-full bg-zinc-200" />
                    <div className="h-2 w-3/4 rounded-full bg-zinc-200" />
                    <div className="h-2 w-1/2 rounded-full bg-red-200" />
                  </div>
                </motion.div>
              </div>

              <div>
                <p className="mb-3 text-sm font-black uppercase tracking-[0.18em] text-red-200">Assessment completed</p>
                <h3 className="text-4xl font-black leading-tight sm:text-5xl">
                  Thank you{submittedLead?.name ? `, ${submittedLead.name}` : ""}. Our expert team will guide you soon.
                </h3>
                <p className="mt-5 max-w-2xl text-lg leading-8 text-zinc-300">
                  Your details have been received. A Zenro counsellor will help you understand the right Japanese learning level, career readiness track, and next preparation step. Meanwhile, you can download the brochure.
                </p>
                <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                  <PrimaryButton dark icon={Download} onClick={downloadGuide}>Download Brochure</PrimaryButton>
                  <OutlineButton icon={MessageCircle} onClick={() => scrollToId("contact")}>Talk To Our Team</OutlineButton>
                </div>
              </div>
            </div>
            <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
              {resourceCards.map(([label, Icon], index) => (
                <motion.div
                  key={label}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.06 }}
                  className="rounded-3xl border border-white/10 bg-white/10 p-4"
                >
                  <Icon className="mb-4 h-6 w-6 text-red-200" />
                  <p className="text-sm font-black leading-6">{label}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </div>

      {open && (
        <div className="fixed inset-0 z-[80] grid place-items-center bg-zinc-950/85 px-4 py-6 backdrop-blur-md">
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            className="relative max-h-[92vh] w-full max-w-3xl overflow-y-auto rounded-[2rem] border border-white/20 bg-white/90 p-4 shadow-2xl backdrop-blur-xl sm:p-6"
            role="dialog"
            aria-modal="true"
            aria-labelledby="assessment-title"
          >
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="absolute right-4 top-4 z-10 rounded-full border border-zinc-200 bg-white p-2 text-zinc-700 shadow-sm transition hover:bg-red-50 hover:text-red-600"
              aria-label="Close assessment"
            >
              <X className="h-5 w-5" />
            </button>

            {step === "quiz" && (
              <motion.div key={activeQuestion} initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} className="p-2 sm:p-4">
                <div className="mb-8 pr-10">
                  <div className="mb-3 flex items-center justify-between gap-4">
                    <p className="text-xs font-black uppercase tracking-[0.18em] text-red-600">Building your career profile…</p>
                    <p className="text-sm font-black text-zinc-500">{activeQuestion + 1}/{quizQuestions.length}</p>
                  </div>
                  <div className="h-2 overflow-hidden rounded-full bg-zinc-200">
                    <motion.div className="h-full rounded-full bg-gradient-to-r from-red-600 to-zinc-950" animate={{ width: `${progress}%` }} />
                  </div>
                </div>
                <h3 id="assessment-title" className="text-3xl font-black leading-tight text-zinc-950 sm:text-4xl">
                  {quizQuestions[activeQuestion].q}
                </h3>
                <div className="mt-7 grid gap-3 sm:grid-cols-2">
                  {quizQuestions[activeQuestion].options.map((option, index) => (
                    <motion.button
                      key={option}
                      type="button"
                      onClick={() => chooseAnswer(option)}
                      whileHover={{ y: -4 }}
                      whileTap={{ scale: 0.98 }}
                      className="group min-h-24 rounded-3xl border border-zinc-200 bg-white p-5 text-left shadow-soft transition hover:border-red-200 hover:bg-red-50"
                    >
                      <div className="mb-4 flex items-center justify-between">
                        <span className="grid h-9 w-9 place-items-center rounded-2xl bg-zinc-950 text-sm font-black text-white">{index + 1}</span>
                        <ArrowRight className="h-5 w-5 text-zinc-300 transition group-hover:translate-x-1 group-hover:text-red-600" />
                      </div>
                      <span className="text-lg font-black leading-tight text-zinc-950">{option}</span>
                    </motion.button>
                  ))}
                </div>
              </motion.div>
            )}

            {step === "processing" && (
              <div className="relative min-h-[32rem] overflow-hidden rounded-[1.5rem] bg-zinc-950 p-8 text-white">
                <JapanLandmarkBackdrop />
                <div className="relative grid min-h-[28rem] place-items-center text-center">
                  <div>
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 1.4, repeat: Infinity, ease: "linear" }}
                      className="mx-auto mb-8 grid h-24 w-24 place-items-center rounded-full border border-red-200/30 bg-white/10 shadow-glow"
                    >
                      <Sparkles className="h-9 w-9 text-red-200" />
                    </motion.div>
                    <h3 className="text-4xl font-black">Analyzing Your Responses…</h3>
                    <motion.p
                      key={processingMessages[processingIndex]}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="mt-5 text-lg font-bold text-red-100"
                    >
                      {processingMessages[processingIndex]}
                    </motion.p>
                  </div>
                </div>
              </div>
            )}

            {step === "teaser" && (
              <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} className="p-2 sm:p-4">
                <div className="rounded-[1.5rem] bg-zinc-950 p-7 text-white shadow-glow">
                  <p className="mb-3 text-sm font-black uppercase tracking-[0.18em] text-red-200">Quick insight</p>
                  <h3 className="text-4xl font-black leading-tight">You show strong potential for global career opportunities 🇯🇵</h3>
                  <p className="mt-5 text-lg leading-8 text-zinc-300">
                    Your responses indicate strong growth-oriented career traits.
                  </p>
                  <button
                    type="button"
                    onClick={() => setStep("form")}
                    className="mt-8 inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-white px-6 text-sm font-black text-zinc-950 transition hover:bg-red-50"
                  >
                    Unlock My Guide <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </motion.div>
            )}

            {step === "form" && (
              <motion.form initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} onSubmit={submitGuide} className="p-2 sm:p-4">
                <div className="mb-7">
                  <p className="mb-3 text-sm font-black uppercase tracking-[0.18em] text-red-600">Guide access</p>
                  <h3 className="text-3xl font-black leading-tight text-zinc-950 sm:text-4xl">
                    Almost There. Unlock Your Japan Career Guide
                  </h3>
                  <p className="mt-4 text-base leading-7 text-zinc-600">
                    Enter your details to receive your guide with pathways, preparation resources, and Japan career insights.
                  </p>
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  {[
                    ["name", "Full Name", "text", User],
                    ["phone", "Mobile Number", "tel", Phone],
                    ["email", "Email Address", "email", Mail],
                    ["city", "City", "text", MapPin]
                  ].map(([field, label, type, Icon]) => (
                    <label key={field} className="group relative block">
                      <Icon className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-zinc-400 transition group-focus-within:text-red-600" />
                      <input
                        type={type}
                        required
                        value={formData[field]}
                        onChange={(event) => setFormData((current) => ({ ...current, [field]: event.target.value }))}
                        placeholder=" "
                        className="peer h-16 w-full rounded-2xl border border-zinc-200 bg-white/80 px-12 pt-4 font-bold text-zinc-950 outline-none transition focus:border-red-300 focus:ring-4 focus:ring-red-100"
                      />
                      <span className="pointer-events-none absolute left-12 top-2 text-xs font-black uppercase tracking-[0.14em] text-zinc-500 transition peer-placeholder-shown:top-5 peer-placeholder-shown:text-sm peer-placeholder-shown:normal-case peer-placeholder-shown:tracking-normal peer-focus:top-2 peer-focus:text-xs peer-focus:uppercase peer-focus:tracking-[0.14em] peer-focus:text-red-600">
                        {label}
                      </span>
                    </label>
                  ))}
                </div>
                {submitError && <p className="mt-4 rounded-2xl bg-red-50 p-4 text-sm font-bold text-red-700">{submitError}</p>}
                <button
                  type="submit"
                  disabled={submitting}
                  className="mt-6 flex min-h-14 w-full items-center justify-center gap-2 rounded-full bg-zinc-950 px-6 text-sm font-black text-white shadow-glow transition hover:bg-red-700 disabled:cursor-not-allowed disabled:bg-zinc-500"
                >
                  {submitting ? "Saving Your Details..." : "Submit My Details"} <Send className="h-4 w-4" />
                </button>
              </motion.form>
            )}
          </motion.div>
        </div>
      )}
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
            Start Japanese with clarity, structure, and a Japan career pathway.
          </h2>
        </div>
        <div className="flex flex-col justify-end gap-3 sm:flex-row lg:flex-col">
          <PrimaryButton dark onClick={() => scrollToId("contact")}>Check Your Eligibility</PrimaryButton>
          <OutlineButton onClick={() => scrollToId("contact")}>Download Brochure</OutlineButton>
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
      <SilkDivider />
      <WhyLearnJapanese />
      <WhyJapan />
      <WhyZenro />
      <SakuraDivider />
      <TrustSection />
      <RealZenroMoments />
      <Programs />
      <SakuraDivider dark />
      <CareerPathway />
      <ZenroSelect />
      <WhoFor />
      <SakuraDivider />
      <Stories />
      <GoogleReviews />
      <Recruiters />
      <JulyIntake />
      <FAQ />
      <LeadForm />
      <Disclaimer />
      <Footer />
    </main>
  );
}

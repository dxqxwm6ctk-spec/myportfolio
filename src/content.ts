import { useEffect, useState } from "react";
import { get, onValue, ref, set } from "firebase/database";

import { db } from "./firebase";

export type Lang = "en" | "ar";

export interface ProjectContent {
  badge: string;
  counter: string;
  title: string;
  desc: string;
  bullets: string[];
  tags: string[];
  ctaLabel: string;
}

export interface LangContent {
  brand: string;
  location: string;
  nav: { journey: string; stack: string; works: string; contact: string };
  heroLine1: string;
  heroLine2: string;
  hero: { role: string; intro: string };
  journey: {
    title: string;
    item1: { period: string; title: string; desc: string };
    item2: { period: string; title: string; desc: string };
  };
  skills: {
    mobileLabel: string;
    mobileValue: string;
    webLabel: string;
    webValue: string;
    backendLabel: string;
    backendValue: string;
    languagesLabel: string;
    languagesValue: string;
    gradYear: string;
    graduationLabel: string;
  };
  projects: {
    challengeApp: ProjectContent;
    finance: ProjectContent;
    cloudToys: ProjectContent;
    blockSiege: ProjectContent;
    grammarApp: ProjectContent;
    qrApp: ProjectContent;
    gazGo: ProjectContent;
    unimove: ProjectContent;
  };
  contact: {
    title1: string;
    title2: string;
    subtitle: string;
    fullNameLabel: string;
    namePlaceholder: string;
    messageLabel: string;
    messagePlaceholder: string;
    send: string;
  };
  footer: {
    rights: string;
    linkedinLabel: string;
    githubLabel: string;
    builtWith: string;
  };
  langToggle: string;
}

export interface SiteContent {
  en: LangContent;
  ar: LangContent;
  images: {
    profile: string;
    projectMobile: string;
    projectFinance: string;
    blockSiegeIcon: string;
    grammarAppIcon: string;
    qrAppIcon: string;
    gazGoIcon: string;
    gazGoCustomerIcon: string;
    gazGoAdminPlatform: string;
    gazGoAdminAgency: string;
    unimoveApp: string;
    unimoveLeader: string;
  };
  links: {
    appleDeveloperProfile: string;
    googlePlayDeveloperProfile: string;
    gasGoCustomerAppStore: string;
    gasGoDriverAppStore: string;
    gasGoCustomerGooglePlay: string;
    gasGoDriverGooglePlay: string;
    challengeAppGithub: string;
    cloudToys: string;
    blockSiegePlayStore: string;
    linkedin: string;
    github: string;
    email: string;
  };
}

// NOTE: this mirrors the portfolio site's own built-in defaults (see
// MyPortfolio/src/lib/content.ts) so the two projects stay independent —
// no cross-project imports. Image fields default to "" here because this
// standalone admin has no bundled assets; leave an image field blank and
// the portfolio site falls back to its own bundled picture.
export const defaultContent: SiteContent = {
  en: {
    brand: "AF",
    location: "AMMAN, JO",
    nav: { journey: "Journey", stack: "Stack", works: "Works", contact: "Contact" },
    heroLine1: "ALHASAN",
    heroLine2: "FARAG",
    hero: {
      role: "Software Engineer",
      intro:
        "I build mobile apps that reach production and the platforms that run behind them: Flutter apps in Arabic and English, APIs with live tracking, and admin dashboards that operate a real business. Based in Amman, publishing on the App Store as Alhasan Farag and on Google Play as Alhasan Labs.",
    },
    journey: {
      title: "The Journey",
      item1: {
        period: "2024 — PRESENT",
        title: "Software Engineering Student",
        desc: "Started my bachelor's degree in Software Engineering, deepening my understanding of algorithms, systems, and software architecture.",
      },
      item2: {
        period: "2020 — 2023",
        title: "Self-Taught Programmer",
        desc: "Fell in love with programming through Sketchware, then expanded into mobile apps, web development, and UI design.",
      },
    },
    skills: {
      mobileLabel: "Mobile",
      mobileValue: "Flutter",
      webLabel: "Web",
      webValue: "HTML / CSS / JS",
      backendLabel: "Backend",
      backendValue: "Firebase",
      languagesLabel: "Languages",
      languagesValue: "Dart / C# / JS",
      gradYear: "2028",
      graduationLabel: "Expected\nGraduation",
    },
    projects: {
      challengeApp: {
        badge: "Featured Project",
        counter: "01 / 07",
        title: "ChallengeApp",
        desc: "A mobile social competition platform where users create, share, and compete with short-form content. Built with a creator-first UX, smooth dark-mode interface, and real-time leaderboard flows.",
        bullets: [
          "Real-time leaderboard and XP ranking system.",
          "Creator profile with media grid and engagement.",
          "Polished dark visual identity for mobile.",
        ],
        tags: ["Flutter", "Dart", "Firebase"],
        ctaLabel: "View on GitHub",
      },
      finance: {
        badge: "UI Exploration",
        counter: "",
        title: "Finance Dashboard Concept",
        desc: "A warm minimal dashboard exploration focused on data visualization, component hierarchy, and accessible color contrast.",
        bullets: [],
        tags: ["React", "Tailwind CSS", "UI Design"],
        ctaLabel: "",
      },
      cloudToys: {
        badge: "E-commerce",
        counter: "02 / 07",
        title: "Cloud Toys",
        desc: "An online toy store serving customers in Jordan, built with a clean storefront experience for browsing products and placing orders.",
        bullets: [],
        tags: ["React", "Netlify", "E-commerce"],
        ctaLabel: "Visit Website",
      },
      blockSiege: {
        badge: "Published Game",
        counter: "03 / 07",
        title: "Block Siege",
        desc: "A strategic block-defense mobile game published on Google Play. Players build, defend, and siege block-based towers with a tactile visual style and arcade pacing.",
        bullets: [
          "Live on Google Play with real player sessions.",
          "Tower-defense mechanics with siege combat.",
          "Polished dark fantasy UI and icon identity.",
        ],
        tags: ["Unity", "C#", "Mobile Game"],
        ctaLabel: "View on Google Play",
      },
      grammarApp: {
        badge: "First Project",
        counter: "04 / 07",
        title: "Arabic Grammar Rules",
        desc: "An educational Arabic grammar app I built in 2020 with Sketchware — my very first programming project, and the spark that started my whole journey into software.",
        bullets: [
          "Full Arabic grammar curriculum organized into clear lessons.",
          "Built entirely in Sketchware before I knew how to write real code.",
        ],
        tags: ["Sketchware", "Android", "2020"],
        ctaLabel: "",
      },
      qrApp: {
        badge: "Second Project",
        counter: "05 / 07",
        title: "QR Code Generator",
        desc: "A QR code generator app I built in 2022 with Sketchware, after coming back from a break from programming for school — my second project, and the first sign the passion hadn't faded.",
        bullets: [
          "Generates QR codes for links, WhatsApp, phone numbers, text, YouTube, Facebook, and more.",
          "Saves generated codes as images directly to the device.",
          "Supports Arabic and English.",
        ],
        tags: ["Sketchware", "Android", "2022"],
        ctaLabel: "",
      },
      gazGo: {
        badge: "Delivery Platform",
        counter: "06 / 07",
        title: "GasGo — Gas Delivery Platform",
        desc: "A complete home gas delivery platform built in 2026 together with a friend: a customer app, a driver app, and a two-tier admin dashboard for both the platform owner and every licensed delivery agency.",
        bullets: [
          "Customer app: browse cylinder types, pick an address, track delivery live, and pay cash or by card.",
          "Driver app: live delivery requests, real-time tracking, and cash-on-delivery collection.",
          "Platform admin dashboard: manages agencies, drivers, cities, revenue, and subscriptions.",
          "Agency dashboard: gives each licensed franchise its own view of orders, drivers, and wallet.",
        ],
        tags: ["Delivery Platform", "Team Project", "2026"],
        ctaLabel: "",
      },
      unimove: {
        badge: "Campus Transit App",
        counter: "07 / 07",
        title: "Unimove",
        desc: "A ride app for private university students in Jordan, letting students request on-campus shuttle rides and letting fleet leaders dynamically assign buses to loading zones in real time.",
        bullets: [
          "Secure sign-in restricted to university Microsoft accounts (Entra ID).",
          "On-demand ride requests with live transit status tracking.",
          "Fleet leader dashboard for dynamic bus assignment across campus loading zones.",
        ],
        tags: ["Mobile App", "Microsoft Entra", "2026"],
        ctaLabel: "",
      },
    },
    contact: {
      title1: "Have a project",
      title2: "in mind?",
      subtitle: "Open for internships, freelance, and collaboration.",
      fullNameLabel: "Full Name",
      namePlaceholder: "Your name",
      messageLabel: "Message",
      messagePlaceholder: "What are we building?",
      send: "Send Inquiry",
    },
    footer: {
      rights: "© 2026 Alhasan Farag. All Rights Reserved.",
      linkedinLabel: "LinkedIn",
      githubLabel: "GitHub",
      builtWith: "Built with care in Amman.",
    },
    langToggle: "عربي",
  },
  ar: {
    brand: "AF",
    location: "عمّان، الأردن",
    nav: { journey: "المسيرة", stack: "المهارات", works: "الأعمال", contact: "تواصل" },
    heroLine1: "الحسن",
    heroLine2: "فرج",
    hero: {
      role: "مهندس برمجيات",
      intro:
        "أبني برمجيات عملية بواجهات نظيفة وحديثة. طالب هندسة برمجيات من عمّان، أجمع بين الدقة الهندسية والتصميم المدروس.",
    },
    journey: {
      title: "المسيرة",
      item1: {
        period: "2024 — الآن",
        title: "طالب هندسة برمجيات",
        desc: "بدأت درجة البكالوريوس في هندسة البرمجيات، لتعميق فهمي للخوارزميات والأنظمة وهندسة البرمجيات.",
      },
      item2: {
        period: "2020 — 2023",
        title: "مبرمج ذاتي التعلم",
        desc: "أحببت البرمجة من خلال Sketchware، ثم توسعت نحو تطبيقات الجوال وتطوير الويب وتصميم الواجهات.",
      },
    },
    skills: {
      mobileLabel: "الجوال",
      mobileValue: "Flutter",
      webLabel: "الويب",
      webValue: "HTML / CSS / JS",
      backendLabel: "الخلفية",
      backendValue: "Firebase",
      languagesLabel: "اللغات",
      languagesValue: "Dart / C# / JS",
      gradYear: "2028",
      graduationLabel: "التخرج\nالمتوقع",
    },
    projects: {
      challengeApp: {
        badge: "مشروع مميز",
        counter: "01 / 07",
        title: "ChallengeApp",
        desc: "منصة تحديات اجتماعية للجوال يقوم فيها المستخدمون بإنشاء ومشاركة محتوى قصير والتنافس عليه. مبنية بتجربة تركز على صناع المحتوى، وواجهة داكنة سلسة، ولوحة صدارة فورية.",
        bullets: [
          "لوحة صدارة فورية ونظام تصنيف بالنقاط.",
          "ملف تعريف لصانع المحتوى مع شبكة وسائط وتفاعل.",
          "هوية بصرية داكنة أنيقة للجوال.",
        ],
        tags: ["Flutter", "Dart", "Firebase"],
        ctaLabel: "عرض على GitHub",
      },
      finance: {
        badge: "استكشاف واجهات",
        counter: "",
        title: "تصميم لوحة تحكم مالية",
        desc: "استكشاف تصميمي دافئ وبسيط للوحة تحكم يركز على تصور البيانات وتسلسل العناصر وتباين ألوان يراعي إمكانية الوصول.",
        bullets: [],
        tags: ["React", "Tailwind CSS", "UI Design"],
        ctaLabel: "",
      },
      cloudToys: {
        badge: "تجارة إلكترونية",
        counter: "02 / 07",
        title: "Cloud Toys",
        desc: "متجر إلكتروني للألعاب يخدم عملاء في الأردن، مبني بتجربة تسوق نظيفة لتصفح المنتجات وإتمام الطلبات.",
        bullets: [],
        tags: ["React", "Netlify", "تجارة إلكترونية"],
        ctaLabel: "زيارة الموقع",
      },
      blockSiege: {
        badge: "لعبة منشورة",
        counter: "03 / 07",
        title: "Block Siege",
        desc: "لعبة جوال استراتيجية للدفاع بالمكعبات منشورة على Google Play. يبني اللاعبون الأبراج ويدافعون عنها ويحاصرونها بأسلوب بصري ملموس وإيقاع أركيد.",
        bullets: [
          "متاحة على Google Play بجلسات لاعبين حقيقية.",
          "آليات دفاع أبراج مع معارك حصار.",
          "هوية بصرية داكنة وأيقونة مصقولة.",
        ],
        tags: ["Unity", "C#", "لعبة جوال"],
        ctaLabel: "عرض على Google Play",
      },
      grammarApp: {
        badge: "أول مشروع",
        counter: "04 / 07",
        title: "قواعد اللغة العربية",
        desc: "تطبيق تعليمي لقواعد اللغة العربية بنيته سنة 2020 على منصة Sketchware — أول مشروع برمجي إلي على الإطلاق، وهو اللي فتح شغفي بالبرمجة من الأساس.",
        bullets: [
          "منهج كامل لقواعد اللغة العربية مقسّم لدروس واضحة.",
          "بُني بالكامل على Sketchware قبل ما أتعلم كتابة كود حقيقي.",
        ],
        tags: ["Sketchware", "Android", "2020"],
        ctaLabel: "",
      },
      qrApp: {
        badge: "ثاني مشروع",
        counter: "05 / 07",
        title: "مولّد أكواد QR",
        desc: "تطبيق لإنشاء أكواد QR بنيته سنة 2022 على Sketchware بعد رجوعي للبرمجة من انقطاع لأسباب دراسية — ثاني مشروع إلي، وأول إشارة إنو الشغف ما خمد.",
        bullets: [
          "إنشاء أكواد QR للروابط والواتساب والأرقام والنصوص ويوتيوب وفيسبوك وغيرها.",
          "حفظ الأكواد الناتجة كصور مباشرة على الجهاز.",
          "يدعم اللغتين العربية والإنجليزية.",
        ],
        tags: ["Sketchware", "Android", "2022"],
        ctaLabel: "",
      },
      gazGo: {
        badge: "منصة توصيل",
        counter: "06 / 07",
        title: "GasGo — منصة توصيل الغاز",
        desc: "منصة متكاملة لتوصيل الغاز المنزلي بنيتها سنة 2026 بالتعاون مع صديقي: تطبيق للعملاء، تطبيق للسائقين، ولوحة تحكم بمستويين — للإدارة العامة وللوكالات المرخصة.",
        bullets: [
          "تطبيق العملاء: تصفح أنواع الأسطوانات، اختيار العنوان، تتبع التوصيل لحظيًا، والدفع نقدًا أو بالبطاقة.",
          "تطبيق السائقين: طلبات توصيل لحظية، تتبع حي، وتحصيل المبلغ نقدًا عند التسليم.",
          "لوحة تحكم الإدارة العامة: تدير الوكالات والسائقين والمدن والإيرادات والاشتراكات.",
          "لوحة تحكم خاصة بكل وكالة مرخصة: طلباتها وسائقيها ومحفظتها بشكل مستقل.",
        ],
        tags: ["منصة توصيل", "مشروع مشترك", "2026"],
        ctaLabel: "",
      },
      unimove: {
        badge: "تطبيق تنقل جامعي",
        counter: "07 / 07",
        title: "Unimove",
        desc: "تطبيق مواصلات لطلاب الجامعات الخاصة في الأردن، بيمكّن الطلاب من طلب توصيلة داخل الحرم الجامعي، وبيمكّن قادة الأسطول من توزيع الباصات ديناميكيًا على مناطق التحميل لحظيًا.",
        bullets: [
          "تسجيل دخول آمن مقتصر على حسابات الجامعة عبر Microsoft (Entra ID).",
          "طلب مواصلات عند الطلب مع تتبع حالة النقل لحظيًا.",
          "لوحة تحكم لقادة الأسطول لتوزيع الباصات ديناميكيًا على مناطق الحرم الجامعي.",
        ],
        tags: ["تطبيق جوال", "Microsoft Entra", "2026"],
        ctaLabel: "",
      },
    },
    contact: {
      title1: "عندك مشروع",
      title2: "في بالك؟",
      subtitle: "متاح للتدريب والعمل الحر والتعاون.",
      fullNameLabel: "الاسم الكامل",
      namePlaceholder: "اسمك",
      messageLabel: "الرسالة",
      messagePlaceholder: "شو رح نبني؟",
      send: "إرسال الطلب",
    },
    footer: {
      rights: "© 2026 الحسن فرج. جميع الحقوق محفوظة.",
      linkedinLabel: "لينكدإن",
      githubLabel: "جيت هاب",
      builtWith: "صُنع بعناية في عمّان.",
    },
    langToggle: "English",
  },
  images: {
    profile: "",
    projectMobile: "",
    projectFinance: "",
    blockSiegeIcon: "",
    grammarAppIcon: "",
    qrAppIcon: "",
    gazGoIcon: "",
    gazGoCustomerIcon: "",
    gazGoAdminPlatform: "",
    gazGoAdminAgency: "",
    unimoveApp: "",
    unimoveLeader: "",
  },
  links: {
    appleDeveloperProfile:
      "https://apps.apple.com/jo/developer/alhasan-farag/id6806400782?l=ar",
    googlePlayDeveloperProfile:
      "https://play.google.com/store/apps/developer?id=Alhasan+Labs",
    gasGoCustomerAppStore:
      "https://apps.apple.com/jo/app/gasgo-jo/id6806400779?l=ar",
    gasGoDriverAppStore:
      "https://apps.apple.com/jo/app/gasgo-driver-jo/id6806401394?l=ar",
    gasGoCustomerGooglePlay:
      "https://play.google.com/store/apps/details?id=com.gasgo.customer",
    gasGoDriverGooglePlay:
      "https://play.google.com/store/apps/details?id=com.gasgo.driver",
    challengeAppGithub: "https://github.com/dxqxwm6ctk-spec/Automation_site_",
    cloudToys: "https://cloudtoys.netlify.app",
    blockSiegePlayStore:
      "https://play.google.com/store/apps/details?id=com.onesec.late.onesecondlate",
    linkedin: "https://www.linkedin.com/in/alhasan-farag-93b719397",
    github: "https://github.com/dxqxwm6ctk-spec",
    email: "hello@alhasanfarag.dev",
  },
};

const CONTENT_PATH = "content";

function isPlainObject(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function deepMerge<T>(base: T, override: unknown): T {
  if (Array.isArray(base)) {
    return (Array.isArray(override) ? override : base) as T;
  }
  if (isPlainObject(base) && isPlainObject(override)) {
    const result: Record<string, unknown> = { ...base };
    for (const key of Object.keys(base)) {
      result[key] = deepMerge(
        (base as Record<string, unknown>)[key],
        override[key],
      );
    }
    return result as T;
  }
  return (override === undefined ? base : (override as T)) as T;
}

// Empty-string leaves in `incoming` fall back to whatever is already live in
// the database instead of overwriting it — this stops a blank image/link
// field (e.g. one never touched in this session) from clobbering real data.
function mergeSkippingEmptyStrings<T>(existing: T, incoming: T): T {
  if (typeof incoming === "string") {
    return (incoming === "" ? existing : incoming) as T;
  }
  if (Array.isArray(incoming)) {
    return incoming;
  }
  if (isPlainObject(incoming) && isPlainObject(existing)) {
    const result: Record<string, unknown> = { ...incoming };
    for (const key of Object.keys(incoming)) {
      result[key] = mergeSkippingEmptyStrings(existing[key], incoming[key]);
    }
    return result as T;
  }
  return incoming;
}

export function useContent() {
  const [content, setContent] = useState<SiteContent>(defaultContent);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const contentRef = ref(db, CONTENT_PATH);
    const unsubscribe = onValue(contentRef, (snapshot) => {
      const remote = snapshot.val();
      setContent(remote ? deepMerge(defaultContent, remote) : defaultContent);
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  return { content, loading };
}

export async function saveContent(content: SiteContent) {
  const snapshot = await get(ref(db, CONTENT_PATH));
  const live = snapshot.val();
  const payload = live
    ? mergeSkippingEmptyStrings(deepMerge(defaultContent, live), content)
    : content;
  await set(ref(db, CONTENT_PATH), payload);
}

import { useEffect, useState } from "react";
import { signInAnonymously, signOut } from "firebase/auth";

import {
  type Lang,
  type LangContent,
  type SiteContent,
  defaultContent,
  saveContent,
  useContent,
} from "./content";
import { auth } from "./firebase";

const ADMIN_PASSWORD = "BA123123ba";

function setDeep<T>(obj: T, path: (string | number)[], value: unknown): T {
  if (path.length === 0) return value as T;
  const [key, ...rest] = path;
  if (Array.isArray(obj)) {
    const copy = [...obj];
    copy[key as number] = setDeep(copy[key as number], rest, value);
    return copy as unknown as T;
  }
  const record = { ...(obj as Record<string, unknown>) };
  record[key as string] = setDeep(record[key as string], rest, value);
  return record as T;
}

function Field({
  label,
  value,
  onChange,
  textarea,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  textarea?: boolean;
}) {
  return (
    <label className="block space-y-1">
      <span className="text-[10px] font-bold uppercase text-neutral-500">{label}</span>
      {textarea ? (
        <textarea
          value={value}
          onChange={(e) => onChange(e.target.value)}
          rows={3}
          className="w-full rounded-lg border border-neutral-300 bg-white px-3 py-2 text-sm focus:border-neutral-900 focus:outline-none"
        />
      ) : (
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="w-full rounded-lg border border-neutral-300 bg-white px-3 py-2 text-sm focus:border-neutral-900 focus:outline-none"
        />
      )}
    </label>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="space-y-4 rounded-2xl border border-neutral-200 bg-neutral-50 p-6">
      <h3 className="font-bold text-neutral-900">{title}</h3>
      <div className="grid gap-4 sm:grid-cols-2">{children}</div>
    </div>
  );
}

function LangEditor({
  lang,
  langContent,
  update,
}: {
  lang: Lang;
  langContent: LangContent;
  update: (path: (string | number)[], value: unknown) => void;
}) {
  const p = (...path: (string | number)[]) => [lang, ...path];

  return (
    <div className="space-y-6">
      <Section title="العلامة والتنقل">
        <Field label="اسم العلامة (Brand)" value={langContent.brand} onChange={(v) => update(p("brand"), v)} />
        <Field label="الموقع" value={langContent.location} onChange={(v) => update(p("location"), v)} />
        <Field label="زر تبديل اللغة" value={langContent.langToggle} onChange={(v) => update(p("langToggle"), v)} />
        <Field label="رابط: المسيرة" value={langContent.nav.journey} onChange={(v) => update(p("nav", "journey"), v)} />
        <Field label="رابط: المهارات" value={langContent.nav.stack} onChange={(v) => update(p("nav", "stack"), v)} />
        <Field label="رابط: الأعمال" value={langContent.nav.works} onChange={(v) => update(p("nav", "works"), v)} />
        <Field label="رابط: تواصل" value={langContent.nav.contact} onChange={(v) => update(p("nav", "contact"), v)} />
      </Section>

      <Section title="الهيرو (الاسم الكبير)">
        <Field label="السطر الأول" value={langContent.heroLine1} onChange={(v) => update(p("heroLine1"), v)} />
        <Field label="السطر الثاني" value={langContent.heroLine2} onChange={(v) => update(p("heroLine2"), v)} />
        <Field label="المسمى الوظيفي" value={langContent.hero.role} onChange={(v) => update(p("hero", "role"), v)} />
        <Field
          label="النص التعريفي"
          value={langContent.hero.intro}
          onChange={(v) => update(p("hero", "intro"), v)}
          textarea
        />
      </Section>

      <Section title="المسيرة">
        <Field label="عنوان القسم" value={langContent.journey.title} onChange={(v) => update(p("journey", "title"), v)} />
        <div />
        <Field label="فترة 1" value={langContent.journey.item1.period} onChange={(v) => update(p("journey", "item1", "period"), v)} />
        <Field label="عنوان 1" value={langContent.journey.item1.title} onChange={(v) => update(p("journey", "item1", "title"), v)} />
        <Field label="وصف 1" value={langContent.journey.item1.desc} onChange={(v) => update(p("journey", "item1", "desc"), v)} textarea />
        <div />
        <Field label="فترة 2" value={langContent.journey.item2.period} onChange={(v) => update(p("journey", "item2", "period"), v)} />
        <Field label="عنوان 2" value={langContent.journey.item2.title} onChange={(v) => update(p("journey", "item2", "title"), v)} />
        <Field label="وصف 2" value={langContent.journey.item2.desc} onChange={(v) => update(p("journey", "item2", "desc"), v)} textarea />
      </Section>

      <Section title="المهارات">
        <Field label="تسمية: الجوال" value={langContent.skills.mobileLabel} onChange={(v) => update(p("skills", "mobileLabel"), v)} />
        <Field label="قيمة: الجوال" value={langContent.skills.mobileValue} onChange={(v) => update(p("skills", "mobileValue"), v)} />
        <Field label="تسمية: الويب" value={langContent.skills.webLabel} onChange={(v) => update(p("skills", "webLabel"), v)} />
        <Field label="قيمة: الويب" value={langContent.skills.webValue} onChange={(v) => update(p("skills", "webValue"), v)} />
        <Field label="تسمية: الخلفية" value={langContent.skills.backendLabel} onChange={(v) => update(p("skills", "backendLabel"), v)} />
        <Field label="قيمة: الخلفية" value={langContent.skills.backendValue} onChange={(v) => update(p("skills", "backendValue"), v)} />
        <Field label="تسمية: اللغات" value={langContent.skills.languagesLabel} onChange={(v) => update(p("skills", "languagesLabel"), v)} />
        <Field label="قيمة: اللغات" value={langContent.skills.languagesValue} onChange={(v) => update(p("skills", "languagesValue"), v)} />
        <Field label="سنة التخرج" value={langContent.skills.gradYear} onChange={(v) => update(p("skills", "gradYear"), v)} />
        <Field
          label="نص التخرج (سطرين)"
          value={langContent.skills.graduationLabel}
          onChange={(v) => update(p("skills", "graduationLabel"), v)}
          textarea
        />
      </Section>

      {(
        [
          ["challengeApp", "مشروع 1 — ChallengeApp"],
          ["finance", "مشروع 2 — Finance Dashboard"],
          ["cloudToys", "مشروع 3 — Cloud Toys"],
          ["blockSiege", "مشروع 4 — Block Siege"],
          ["grammarApp", "مشروع 5 — قواعد اللغة العربية (أول مشروع)"],
          ["qrApp", "مشروع 6 — مولّد QR (ثاني مشروع)"],
          ["gazGo", "مشروع 7 — GasGo (منصة توصيل)"],
          ["unimove", "مشروع 8 — Unimove (تنقل جامعي)"],
        ] as const
      ).map(([key, title]) => {
        const proj = langContent.projects[key];
        return (
          <Section key={key} title={title}>
            <Field label="الشارة (Badge)" value={proj.badge} onChange={(v) => update(p("projects", key, "badge"), v)} />
            <Field label="العداد (مثال 01 / 03)" value={proj.counter} onChange={(v) => update(p("projects", key, "counter"), v)} />
            <Field label="العنوان" value={proj.title} onChange={(v) => update(p("projects", key, "title"), v)} />
            <Field label="زر الإجراء (CTA)" value={proj.ctaLabel} onChange={(v) => update(p("projects", key, "ctaLabel"), v)} />
            <div className="sm:col-span-2">
              <Field label="الوصف" value={proj.desc} onChange={(v) => update(p("projects", key, "desc"), v)} textarea />
            </div>
            <div className="sm:col-span-2">
              <Field
                label="النقاط (سطر لكل نقطة)"
                value={proj.bullets.join("\n")}
                onChange={(v) =>
                  update(
                    p("projects", key, "bullets"),
                    v.split("\n").map((s) => s.trim()).filter(Boolean),
                  )
                }
                textarea
              />
            </div>
            <div className="sm:col-span-2">
              <Field
                label="الوسوم (مفصولة بفاصلة)"
                value={proj.tags.join(", ")}
                onChange={(v) =>
                  update(
                    p("projects", key, "tags"),
                    v.split(",").map((s) => s.trim()).filter(Boolean),
                  )
                }
              />
            </div>
          </Section>
        );
      })}

      <Section title="قسم التواصل">
        <Field label="العنوان (سطر 1)" value={langContent.contact.title1} onChange={(v) => update(p("contact", "title1"), v)} />
        <Field label="العنوان (سطر 2)" value={langContent.contact.title2} onChange={(v) => update(p("contact", "title2"), v)} />
        <div className="sm:col-span-2">
          <Field label="النص الفرعي" value={langContent.contact.subtitle} onChange={(v) => update(p("contact", "subtitle"), v)} />
        </div>
        <Field label="تسمية الاسم" value={langContent.contact.fullNameLabel} onChange={(v) => update(p("contact", "fullNameLabel"), v)} />
        <Field label="نص توضيحي للاسم" value={langContent.contact.namePlaceholder} onChange={(v) => update(p("contact", "namePlaceholder"), v)} />
        <Field label="تسمية الرسالة" value={langContent.contact.messageLabel} onChange={(v) => update(p("contact", "messageLabel"), v)} />
        <Field label="نص توضيحي للرسالة" value={langContent.contact.messagePlaceholder} onChange={(v) => update(p("contact", "messagePlaceholder"), v)} />
        <Field label="زر الإرسال" value={langContent.contact.send} onChange={(v) => update(p("contact", "send"), v)} />
      </Section>

      <Section title="الفوتر">
        <div className="sm:col-span-2">
          <Field label="حقوق النشر" value={langContent.footer.rights} onChange={(v) => update(p("footer", "rights"), v)} />
        </div>
        <Field label="تسمية LinkedIn" value={langContent.footer.linkedinLabel} onChange={(v) => update(p("footer", "linkedinLabel"), v)} />
        <Field label="تسمية GitHub" value={langContent.footer.githubLabel} onChange={(v) => update(p("footer", "githubLabel"), v)} />
        <div className="sm:col-span-2">
          <Field label="نص أسفل الفوتر" value={langContent.footer.builtWith} onChange={(v) => update(p("footer", "builtWith"), v)} />
        </div>
      </Section>
    </div>
  );
}

function AdminEditor() {
  const { content } = useContent();
  const [draft, setDraft] = useState<SiteContent | null>(null);
  const [tab, setTab] = useState<"en" | "ar" | "media">("en");
  const [status, setStatus] = useState<string>("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!draft) setDraft(content);
  }, [content, draft]);

  if (!draft) {
    return <p className="p-8 text-sm text-neutral-500">جاري التحميل...</p>;
  }

  const update = (path: (string | number)[], value: unknown) => {
    setDraft((prev) => (prev ? setDeep(prev, path, value) : prev));
  };

  const handleSave = async () => {
    setSaving(true);
    setStatus("");
    try {
      await saveContent(draft);
      setStatus("تم الحفظ بنجاح ✅");
    } catch (err) {
      setStatus("صار خطأ أثناء الحفظ ❌");
      console.error(err);
    } finally {
      setSaving(false);
    }
  };

  const handleReset = () => {
    if (confirm("متأكد بدك ترجعي كل شي للوضع الافتراضي؟")) {
      setDraft(defaultContent);
    }
  };

  const handleLogout = async () => {
    await signOut(auth);
    window.location.reload();
  };

  return (
    <div className="mx-auto max-w-5xl space-y-6 p-4 md:p-8" dir="rtl">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-2xl font-bold">لوحة تحكم المحتوى</h1>
        <div className="flex gap-2">
          <button
            onClick={handleReset}
            className="rounded-full border border-neutral-300 px-4 py-2 text-xs font-bold uppercase hover:bg-neutral-100"
          >
            استعادة الافتراضي
          </button>
          <button
            onClick={handleLogout}
            className="rounded-full border border-neutral-300 px-4 py-2 text-xs font-bold uppercase hover:bg-neutral-100"
          >
            تسجيل خروج
          </button>
        </div>
      </div>

      <div className="flex gap-2 border-b border-neutral-200">
        {[
          { id: "en" as const, label: "English" },
          { id: "ar" as const, label: "العربية" },
          { id: "media" as const, label: "الصور والروابط" },
        ].map((tabItem) => (
          <button
            key={tabItem.id}
            onClick={() => setTab(tabItem.id)}
            className={`px-4 py-2 text-sm font-bold ${
              tab === tabItem.id
                ? "border-b-2 border-neutral-900 text-neutral-900"
                : "text-neutral-400"
            }`}
          >
            {tabItem.label}
          </button>
        ))}
      </div>

      {tab === "en" && (
        <LangEditor lang="en" langContent={draft.en} update={update} />
      )}
      {tab === "ar" && (
        <LangEditor lang="ar" langContent={draft.ar} update={update} />
      )}
      {tab === "media" && (
        <div className="space-y-6">
          <Section title="الصور (روابط URL)">
            <Field label="صورة البروفايل" value={draft.images.profile} onChange={(v) => update(["images", "profile"], v)} />
            <Field label="صورة ChallengeApp" value={draft.images.projectMobile} onChange={(v) => update(["images", "projectMobile"], v)} />
            <Field label="صورة Finance Dashboard" value={draft.images.projectFinance} onChange={(v) => update(["images", "projectFinance"], v)} />
            <Field label="أيقونة Block Siege" value={draft.images.blockSiegeIcon} onChange={(v) => update(["images", "blockSiegeIcon"], v)} />
            <Field label="أيقونة قواعد اللغة العربية" value={draft.images.grammarAppIcon} onChange={(v) => update(["images", "grammarAppIcon"], v)} />
            <Field label="أيقونة مولّد QR" value={draft.images.qrAppIcon} onChange={(v) => update(["images", "qrAppIcon"], v)} />
            <Field label="أيقونة GasGo (سائق)" value={draft.images.gazGoIcon} onChange={(v) => update(["images", "gazGoIcon"], v)} />
            <Field label="أيقونة GasGo (عميل)" value={draft.images.gazGoCustomerIcon} onChange={(v) => update(["images", "gazGoCustomerIcon"], v)} />
            <Field label="لوحة تحكم GasGo (منصة عامة)" value={draft.images.gazGoAdminPlatform} onChange={(v) => update(["images", "gazGoAdminPlatform"], v)} />
            <Field label="لوحة تحكم GasGo (وكالة مرخصة)" value={draft.images.gazGoAdminAgency} onChange={(v) => update(["images", "gazGoAdminAgency"], v)} />
            <Field label="صورة تطبيق Unimove" value={draft.images.unimoveApp} onChange={(v) => update(["images", "unimoveApp"], v)} />
            <Field label="صورة لوحة قائد الأسطول (Unimove)" value={draft.images.unimoveLeader} onChange={(v) => update(["images", "unimoveLeader"], v)} />
          </Section>
          <p className="text-xs text-neutral-500">
            اتركي أي حقل صورة فاضي إذا ما بدك تغيّري الصورة الحالية — الحفظ ما رح يمسحها.
          </p>
          <Section title="الروابط">
            <Field label="حساب مطوّر Apple (App Store)" value={draft.links.appleDeveloperProfile} onChange={(v) => update(["links", "appleDeveloperProfile"], v)} />
            <Field label="حساب مطوّر Google Play (Alhasan Labs)" value={draft.links.googlePlayDeveloperProfile} onChange={(v) => update(["links", "googlePlayDeveloperProfile"], v)} />
            <Field label="GasGo — تطبيق العملاء (App Store)" value={draft.links.gasGoCustomerAppStore} onChange={(v) => update(["links", "gasGoCustomerAppStore"], v)} />
            <Field label="GasGo — تطبيق السائقين (App Store)" value={draft.links.gasGoDriverAppStore} onChange={(v) => update(["links", "gasGoDriverAppStore"], v)} />
            <Field label="GasGo — تطبيق العملاء (Google Play)" value={draft.links.gasGoCustomerGooglePlay} onChange={(v) => update(["links", "gasGoCustomerGooglePlay"], v)} />
            <Field label="GasGo — تطبيق السائقين (Google Play)" value={draft.links.gasGoDriverGooglePlay} onChange={(v) => update(["links", "gasGoDriverGooglePlay"], v)} />
            <Field label="GitHub — ChallengeApp" value={draft.links.challengeAppGithub} onChange={(v) => update(["links", "challengeAppGithub"], v)} />
            <Field label="Cloud Toys" value={draft.links.cloudToys} onChange={(v) => update(["links", "cloudToys"], v)} />
            <Field label="Google Play — Block Siege" value={draft.links.blockSiegePlayStore} onChange={(v) => update(["links", "blockSiegePlayStore"], v)} />
            <Field label="LinkedIn" value={draft.links.linkedin} onChange={(v) => update(["links", "linkedin"], v)} />
            <Field label="GitHub (فوتر)" value={draft.links.github} onChange={(v) => update(["links", "github"], v)} />
            <Field label="البريد الإلكتروني" value={draft.links.email} onChange={(v) => update(["links", "email"], v)} />
          </Section>
        </div>
      )}

      <div className="sticky bottom-4 flex items-center justify-end gap-4 rounded-2xl border border-neutral-200 bg-white p-4 shadow-lg">
        {status && <span className="text-sm">{status}</span>}
        <button
          onClick={handleSave}
          disabled={saving}
          className="rounded-full bg-neutral-900 px-8 py-3 text-sm font-bold uppercase text-white transition-colors hover:bg-neutral-700 disabled:opacity-50"
        >
          {saving ? "جاري الحفظ..." : "حفظ التغييرات"}
        </button>
      </div>
    </div>
  );
}

function LoginGate() {
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loggingIn, setLoggingIn] = useState(false);
  const [loggedIn, setLoggedIn] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (password !== ADMIN_PASSWORD) {
      setError("كلمة السر غير صحيحة");
      return;
    }
    setLoggingIn(true);
    setError("");
    try {
      await signInAnonymously(auth);
      setLoggedIn(true);
    } catch {
      setError("صار خطأ بالاتصال، حاولي مرة ثانية");
    } finally {
      setLoggingIn(false);
    }
  };

  if (loggedIn) return <AdminEditor />;

  return (
    <div
      dir="rtl"
      className="flex min-h-screen items-center justify-center bg-neutral-100 px-4"
    >
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-sm space-y-4 rounded-3xl bg-white p-8 shadow-xl"
      >
        <h1 className="text-center text-xl font-bold">دخول لوحة التحكم</h1>
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="كلمة السر"
          autoFocus
          className="w-full rounded-xl border border-neutral-300 px-4 py-3 text-center focus:border-neutral-900 focus:outline-none"
        />
        {error && <p className="text-center text-sm text-red-600">{error}</p>}
        <button
          type="submit"
          disabled={loggingIn}
          className="w-full rounded-xl bg-neutral-900 py-3 text-sm font-bold uppercase text-white hover:bg-neutral-700 disabled:opacity-50"
        >
          {loggingIn ? "جاري الدخول..." : "دخول"}
        </button>
      </form>
    </div>
  );
}

export default function App() {
  return <LoginGate />;
}

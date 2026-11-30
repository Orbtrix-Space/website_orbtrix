import { useEffect, useState, type FormEvent } from "react";
import { ArrowUpRight, Mail, MapPin } from "lucide-react";
import { PageHero, Reveal } from "@/components/ui";
import { usePageMeta } from "@/lib/usePageMeta";
import { CONTACT } from "@/data/site";

const field =
  "w-full rounded-xl border border-line-strong bg-bg px-4 py-3 text-sm text-ink placeholder:text-faint transition focus:border-white focus:outline-none";

export default function Contact() {
  usePageMeta("Contact", "Talk to the Orbtrix team about Project E, DISHA, or working together.");

  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [error, setError] = useState("");

  // /contact?message=... prefills the message box.
  useEffect(() => {
    const msg = new URLSearchParams(window.location.search).get("message");
    if (msg) setForm((f) => ({ ...f, message: msg }));
  }, []);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.message.trim() || !/^\S+@\S+\.\S+$/.test(form.email)) {
      setError("Please add your name, a valid email and a message.");
      return;
    }
    setError("");
    const subject = encodeURIComponent(`Website contact. ${form.name}`);
    const body = encodeURIComponent(`Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`);
    window.location.href = `mailto:${CONTACT.email}?subject=${subject}&body=${body}`;
  };

  return (
    <>
      <PageHero eyebrow="Contact" title="Talk to us." lead="Want your satellite to decide in orbit? Want to try DISHA? Write to us." />

      <section className="section pt-0">
        <div className="wrap grid gap-10 lg:grid-cols-2 lg:gap-16">
          <Reveal className="flex flex-col gap-8">
            <div className="flex gap-4">
              <Mail className="mt-1 h-5 w-5 shrink-0 text-white" aria-hidden="true" />
              <div>
                <h2 className="text-base font-medium">Email</h2>
                <a href={`mailto:${CONTACT.email}`} className="mt-1 inline-block text-muted hover:opacity-60">
                  {CONTACT.email}
                </a>
              </div>
            </div>
            <div className="flex gap-4">
              <MapPin className="mt-1 h-5 w-5 shrink-0 text-white" aria-hidden="true" />
              <div>
                <h2 className="text-base font-medium">Office</h2>
                <address className="mt-1 not-italic leading-relaxed text-muted">
                  <span className="block text-ink">{CONTACT.company}</span>
                  {CONTACT.address.map((l) => (
                    <span key={l} className="block">
                      {l}
                    </span>
                  ))}
                </address>
              </div>
            </div>
            <div className="overflow-hidden rounded-2xl border border-line">
              <iframe
                title="Orbtrix office location"
                src={CONTACT.mapsEmbedUrl}
                className="h-64 w-full opacity-80 grayscale invert-[0.9] hue-rotate-180"
                style={{ border: 0 }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <form onSubmit={submit} noValidate className="card flex flex-col gap-5">
              <h2 className="text-xl">Send a message</h2>
              <p className="-mt-3 text-sm">This opens your email app with the message ready.</p>
              <label className="flex flex-col gap-2 text-sm text-ink">
                Name
                <input className={field} value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Your name" />
              </label>
              <label className="flex flex-col gap-2 text-sm text-ink">
                Email
                <input type="email" className={field} value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="you@company.com" />
              </label>
              <label className="flex flex-col gap-2 text-sm text-ink">
                Message
                <textarea rows={5} className={`${field} resize-y`} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} placeholder="What would you like to discuss?" />
              </label>
              {error && (
                <p role="alert" className="text-sm text-red-400">
                  {error}
                </p>
              )}
              <button
                type="submit"
                className="group mt-2 inline-flex items-center gap-2 self-start text-[1.0625rem] font-bold text-ink transition hover:opacity-60"
              >
                Send message
                <ArrowUpRight
                  className="h-[1.1em] w-[1.1em] transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </button>
            </form>
          </Reveal>
        </div>
      </section>
    </>
  );
}

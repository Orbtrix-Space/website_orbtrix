import { Link } from "wouter";
import { CONTACT, FOOTER, SOCIALS } from "@/data/site";
import { Logo, toTop } from "@/components/Nav";
import { ArrowLink } from "@/components/ui";

/* Social icons, drawn in the text colour so they follow the theme. */
function SocialIcon({ icon }: { icon: (typeof SOCIALS)[number]["icon"] }) {
  const c = "h-[1.125rem] w-[1.125rem]";
  if (icon === "x")
    return (
      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden="true">
        <path d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z" />
      </svg>
    );
  const stroke = { fill: "none", stroke: "currentColor", strokeWidth: 1.8, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  if (icon === "linkedin")
    return (
      <svg viewBox="0 0 24 24" className={c} {...stroke} aria-hidden="true">
        <rect x="2.5" y="2.5" width="19" height="19" rx="3" />
        <path d="M7.5 10v6.5M7.5 7.3v.2M11.5 16.5V10m0 3c0-1.7 1.2-3 2.7-3s2.3 1 2.3 2.8v3.7" />
      </svg>
    );
  if (icon === "instagram")
    return (
      <svg viewBox="0 0 24 24" className={c} {...stroke} aria-hidden="true">
        <rect x="2.5" y="2.5" width="19" height="19" rx="5.5" />
        <circle cx="12" cy="12" r="4.2" />
        <path d="M17.3 6.7v.1" />
      </svg>
    );
  return (
    <svg viewBox="0 0 24 24" className={c} {...stroke} aria-hidden="true">
      <rect x="1.8" y="5" width="20.4" height="14" rx="4" />
      <path d="M10 9.2v5.6l4.8-2.8Z" fill="currentColor" />
    </svg>
  );
}

/* The flag of India, to its official proportions (3:2), with the 24-spoke Ashoka Chakra. */
function IndianFlag({ className = "" }: { className?: string }) {
  const spokes = Array.from({ length: 24 }, (_, i) => {
    const a = (i * Math.PI * 2) / 24;
    return <line key={i} x1="45" y1="30" x2={45 + 9 * Math.cos(a)} y2={30 + 9 * Math.sin(a)} />;
  });
  return (
    <svg viewBox="0 0 90 60" className={className} role="img" aria-label="Flag of India">
      <title>India</title>
      <rect width="90" height="20" fill="#FF9933" />
      <rect y="20" width="90" height="20" fill="#FFFFFF" />
      <rect y="40" width="90" height="20" fill="#138808" />
      <g stroke="#000080" strokeWidth="0.7" fill="none">
        <circle cx="45" cy="30" r="9" strokeWidth="1.1" />
        {spokes}
      </g>
      <circle cx="45" cy="30" r="1.6" fill="#000080" />
      <rect x="0.5" y="0.5" width="89" height="59" fill="none" stroke="rgb(0 0 0 / 0.12)" />
    </svg>
  );
}

function Lines({ lines, className = "" }: { lines: string[]; className?: string }) {
  return (
    <address className={`text-sm not-italic leading-[1.75] text-muted ${className}`}>
      {lines.map((line) => (
        <span key={line} className="block">
          {line}
        </span>
      ))}
    </address>
  );
}

const heading = "label-mono font-bold text-ink";

export function Footer() {
  return (
    <footer>
      <div className="wrap grid grid-cols-12 gap-x-8 gap-y-12 pb-12 pt-16 md:pt-20">
        <div className="col-span-12 lg:col-span-4">
          <div className="flex items-center gap-3">
            <Link href="/" onClick={toTop} aria-label="Orbtrix, home" className="flex">
              <Logo />
            </Link>
            <IndianFlag className="h-[0.9rem] w-auto md:h-4" />
          </div>
          <p className="mt-6 max-w-xs text-sm leading-[1.75]">Intelligence for every satellite.</p>
          <ul className="mt-7 flex items-center gap-3 text-ink">
            {SOCIALS.map((s) => (
              <li key={s.label} className="flex">
                {s.href ? (
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.label}
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-line-strong transition hover:opacity-60"
                  >
                    <SocialIcon icon={s.icon} />
                  </a>
                ) : (
                  <span
                    title={`${s.label}, link coming soon`}
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-line-strong opacity-50"
                  >
                    <SocialIcon icon={s.icon} />
                  </span>
                )}
              </li>
            ))}
          </ul>
        </div>

        <div className="col-span-12 grid grid-cols-2 gap-x-8 gap-y-10 sm:grid-cols-3 lg:col-span-8">
          {FOOTER.map((col) => (
            <nav key={col.title} aria-label={col.title}>
              <h2 className={heading}>{col.title}</h2>
              <ul className="mt-6 flex flex-col gap-4">
                {col.links.map((l) => (
                  <li key={l.href}>
                    {l.external ? (
                      <a href={l.href} target="_blank" rel="noopener noreferrer" className="text-sm text-ink transition hover:opacity-60">
                        {l.label}
                      </a>
                    ) : (
                      <Link href={l.href} className="text-sm text-ink transition hover:opacity-60">
                        {l.label}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </nav>
          ))}
          <div className="col-span-2 sm:col-span-1">
            <h2 className={heading}>Contact</h2>
            <a href={`mailto:${CONTACT.email}`} className="mt-6 inline-block text-sm text-ink transition hover:opacity-60">
              {CONTACT.email}
            </a>
            <Lines lines={CONTACT.office} className="mt-4" />
          </div>
        </div>
      </div>

      <div className="wrap grid grid-cols-12 gap-x-8 gap-y-10 pb-14 pt-4">
        <div className="col-span-12 lg:col-span-4">
          <h2 className="label-mono text-faint">Incubated at</h2>
          <p className="mt-5 max-w-sm text-[0.9375rem] font-medium leading-[1.55] text-ink">{CONTACT.incubatedAt}</p>
        </div>
        <div className="col-span-12 grid grid-cols-2 gap-x-8 gap-y-10 sm:grid-cols-3 lg:col-span-8">
          <div>
            <h2 className="label-mono text-faint">Registered office</h2>
            <Lines lines={CONTACT.address} className="mt-5" />
          </div>
          <div className="col-span-2 sm:col-span-1 sm:col-start-3">
            <p className="max-w-xs text-[1.0625rem] font-medium leading-[1.45] text-ink">Building or flying a mission that needs autonomy?</p>
            <ArrowLink href="/contact" className="mt-5 text-[1.0625rem]">
              Talk to us
            </ArrowLink>
          </div>
        </div>
      </div>

      <div className="wrap py-6 text-xs text-faint">
        <p>
          © {new Date().getFullYear()} {CONTACT.company}
        </p>
      </div>
    </footer>
  );
}

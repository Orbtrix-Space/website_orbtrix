import { Link } from "wouter";
import { CONTACT, FOOTER, SOCIALS } from "@/data/site";
import { Logo } from "@/components/Nav";

export function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="wrap grid grid-cols-12 gap-x-8 gap-y-12 py-16 md:py-20">
        <div className="col-span-12 lg:col-span-3">
          <Logo />
          <p className="mt-5 max-w-xs text-sm">Intelligence for every satellite. Connected.</p>
          <a href={`mailto:${CONTACT.email}`} className="mt-6 inline-block text-sm text-ink hover:text-accent">
            {CONTACT.email}
          </a>
          <ul className="mt-4 flex gap-5">
            {SOCIALS.map((s) => (
              <li key={s.href}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-muted transition-colors hover:text-accent"
                >
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="col-span-12 grid grid-cols-2 gap-x-8 gap-y-10 sm:grid-cols-3 lg:col-span-9">
          {FOOTER.map((col) => (
            <nav key={col.title} aria-label={col.title}>
              <h2 className="label-mono text-faint">{col.title}</h2>
              <ul className="mt-5 flex flex-col gap-3">
                {col.links.map((l) => (
                  <li key={l.href}>
                    {l.external ? (
                      <a
                        href={l.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm text-muted transition-colors hover:text-accent"
                      >
                        {l.label}
                      </a>
                    ) : (
                      <Link href={l.href} className="text-sm text-muted transition-colors hover:text-accent">
                        {l.label}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
      </div>

      <div className="border-t border-line">
        <div className="wrap flex flex-col gap-2 py-6 text-xs text-faint sm:flex-row sm:items-center sm:justify-between">
          <p className="text-faint">
            © {new Date().getFullYear()} {CONTACT.company}
          </p>
          <p className="text-faint">Bengaluru, India</p>
        </div>
      </div>
    </footer>
  );
}

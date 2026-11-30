import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "wouter";
import { AnimatePresence, motion } from "motion/react";
import { ChevronDown, Menu, X } from "lucide-react";
import { COMPANY_MENU, PRODUCTS_ABOUT } from "@/data/site";
import { ArrowLink } from "@/components/ui";
import { CATEGORIES, productHref, productsIn, type Category } from "@/data/products";

/** The wordmark. The file is trimmed to the artwork, so the height set here is the height drawn. */
/** The logo always lands on the top of the home page, even when the home page is already open. */
export function toTop() {
  requestAnimationFrame(() => window.scrollTo({ top: 0, left: 0, behavior: "smooth" }));
}

export function Logo({ className = "h-[1.125rem] md:h-[1.3125rem]" }: { className?: string }) {
  return <img src="/logo-wordmark.png" alt="Orbtrix" className={`theme-invert ${className} w-auto`} />;
}

type MenuName = "products" | "company";

/* The header sits on a 12-column grid. The logo holds columns 1 to 3 and the links start at
   column 4. The open menus use the same grid, so their first column lines up with the logo and
   their second with the links above. */
const GRID = "wrap grid grid-cols-12 gap-x-8";

export function Nav() {
  const [location] = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [menu, setMenu] = useState<MenuName | null>(null);
  const [category, setCategory] = useState<Category>("Software");
  const header = useRef<HTMLElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close both menus on navigation, and lock page scroll while the mobile menu is open.
  useEffect(() => {
    setOpen(false);
    setMenu(null);
  }, [location]);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  // The desktop menu closes on Escape and on a press outside the header.
  useEffect(() => {
    if (!menu) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenu(null);
    };
    const onDown = (e: PointerEvent) => {
      if (!header.current?.contains(e.target as Node)) setMenu(null);
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("pointerdown", onDown);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("pointerdown", onDown);
    };
  }, [menu]);

  const active = (href: string) => location === href || location.startsWith(href + "/");
  const inProducts = location.startsWith("/products");
  const inCompany = COMPANY_MENU.some((c) => c.links.some((l) => active(l.href)));

  /* A mouse opens a menu on hover. Touch and keyboard use the click. */
  const hoverOpen = (name: MenuName) => (e: React.PointerEvent) => {
    if (e.pointerType === "mouse") setMenu(name);
  };

  const trigger = (name: MenuName, label: string, here: boolean) => {
    const isOpen = menu === name;
    return (
      <button
        type="button"
        aria-expanded={isOpen}
        aria-controls="nav-menu"
        onClick={() => setMenu(isOpen ? null : name)}
        onPointerEnter={hoverOpen(name)}
        className={`inline-flex items-center gap-1.5 py-2 text-[0.9375rem] font-bold leading-none tracking-[0.01em] transition ${
          isOpen || here ? "text-white" : "text-muted hover:text-white"
        }`}
      >
        {label}
        <ChevronDown
          className={`h-3.5 w-3.5 transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`}
          aria-hidden="true"
        />
      </button>
    );
  };

  return (
    <>
      <header
        ref={header}
        onPointerLeave={(e) => e.pointerType === "mouse" && setMenu(null)}
        className={`fixed inset-x-0 top-0 z-50 transition duration-300 ${
          menu ? "bg-bg" : scrolled || open ? "bg-bg/80 backdrop-blur-xl" : ""
        }`}
      >
        <div className={`${GRID} h-16 items-center md:h-[4.5rem]`}>
          <Link href="/" onClick={() => { setOpen(false); setMenu(null); toTop(); }} aria-label="Orbtrix, home" className="relative z-10 col-span-6 flex items-center lg:col-span-3">
            <Logo />
          </Link>

          <nav aria-label="Main" className="col-span-6 hidden items-center gap-9 lg:flex">
            <Link
              href="/project-e"
              onPointerEnter={(e) => e.pointerType === "mouse" && setMenu(null)}
              className={`py-2 text-[0.9375rem] font-bold leading-none tracking-[0.01em] transition ${
                active("/project-e") ? "text-white" : "text-muted hover:text-white"
              }`}
            >
              Project E
            </Link>
            {trigger("products", "Products", inProducts)}
            {trigger("company", "Company", inCompany)}
          </nav>

          <div className="col-span-3 hidden justify-self-end lg:block">
            <ArrowLink href="/contact" className="text-[0.9375rem]">
              Talk to us
            </ArrowLink>
          </div>

          <button
            type="button"
            className="relative z-10 col-span-6 -mr-2 justify-self-end p-2 text-ink lg:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Desktop menus: full width, on the page ground. */}
        <AnimatePresence>
          {menu && (
            <motion.div
              id="nav-menu"
              key={menu}
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.18, ease: [0.23, 1, 0.32, 1] }}
              className="hidden bg-bg lg:block"
            >
              {menu === "products" ? (
                <div className={`${GRID} pb-14 pt-8`}>
                  <div className="col-span-3">
                    <p className="text-sm text-muted">Products</p>
                    <p className="mt-5 max-w-[17rem] text-[0.9375rem] leading-[1.6] text-ink">{PRODUCTS_ABOUT}</p>
                  </div>
                  <div className="col-span-3">
                    <p className="text-sm text-muted">Categories</p>
                    <ul className="mt-5 flex flex-col gap-3.5">
                      {CATEGORIES.map((c) => (
                        <li key={c.name}>
                          <button
                            type="button"
                            onPointerEnter={() => setCategory(c.name)}
                            onFocus={() => setCategory(c.name)}
                            onClick={() => setCategory(c.name)}
                            className={`text-left text-[1.125rem] font-medium leading-tight tracking-[-0.01em] transition ${
                              category === c.name ? "text-white" : "text-muted hover:text-white"
                            }`}
                          >
                            {c.name}
                          </button>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="col-span-6">
                    <p className="text-sm text-muted">{category}</p>
                    <ul className="mt-5 grid grid-cols-2 gap-x-8 gap-y-6">
                      {productsIn(category).map((p) => (
                        <li key={p.slug}>
                          <Link href={productHref(p.slug)} className="group block">
                            <span className="text-[1.125rem] font-medium leading-tight tracking-[-0.01em] text-white transition group-hover:opacity-60">
                              {p.name}
                            </span>
                            <span className="mt-1.5 block max-w-[18rem] text-sm leading-normal text-muted">{p.line}</span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ) : (
                <div className={`${GRID} pb-14 pt-8`}>
                  {COMPANY_MENU.map((col) => (
                    <div key={col.title} className="col-span-3">
                      <p className="text-sm text-muted">{col.title}</p>
                      <ul className="mt-5 flex flex-col gap-3.5">
                        {col.links.map((l) => (
                          <li key={l.href}>
                            {l.external ? (
                              <a
                                href={l.href}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-[1.125rem] font-medium leading-tight tracking-[-0.01em] text-white transition hover:opacity-60"
                              >
                                {l.label}
                              </a>
                            ) : (
                              <Link
                                href={l.href}
                                className={`text-[1.125rem] font-medium leading-tight tracking-[-0.01em] transition hover:opacity-60 ${
                                  active(l.href) ? "text-ink underline decoration-1 underline-offset-[6px]" : "text-white"
                                }`}
                              >
                                {l.label}
                              </Link>
                            )}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Outside <header>: its backdrop-filter would trap a fixed child. */}
      <AnimatePresence>
        {open && (
          <motion.nav
            aria-label="Mobile"
            className="fixed inset-x-0 bottom-0 top-16 z-40 overflow-y-auto bg-bg lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            <div className="wrap flex flex-col gap-10 pb-10 pt-6">
              {CATEGORIES.map((c) => (
                <div key={c.name}>
                  <p className="text-sm text-muted">{c.name}</p>
                  <ul className="mt-3 flex flex-col gap-3">
                    {productsIn(c.name).map((p) => (
                      <li key={p.slug}>
                        <Link
                          href={productHref(p.slug)}
                          className={`text-xl font-medium ${active(productHref(p.slug)) ? "text-ink underline decoration-1 underline-offset-[6px]" : "text-ink"}`}
                        >
                          {p.name}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
              <div>
                <p className="text-sm text-muted">Constellation</p>
                <Link href="/project-e" className={`mt-3 block text-xl font-medium ${active("/project-e") ? "text-ink underline decoration-1 underline-offset-[6px]" : "text-ink"}`}>
                  Project E
                </Link>
              </div>
              {COMPANY_MENU.map((col) => (
                <div key={col.title}>
                  <p className="text-sm text-muted">{col.title}</p>
                  <ul className="mt-3 flex flex-col gap-3">
                    {col.links.map((l) => (
                      <li key={l.href}>
                        {l.external ? (
                          <a href={l.href} target="_blank" rel="noopener noreferrer" className="text-xl font-medium text-ink">
                            {l.label}
                          </a>
                        ) : (
                          <Link href={l.href} className={`text-xl font-medium ${active(l.href) ? "text-ink underline decoration-1 underline-offset-[6px]" : "text-ink"}`}>
                            {l.label}
                          </Link>
                        )}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
              <ArrowLink href="/contact" className="text-xl">
                Talk to us
              </ArrowLink>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </>
  );
}

import Link from "next/link";
import { navLinks, socials, contact } from "@/lib/site";
import { DiamondMark } from "@/components/ui";
import { FacebookIcon, InstagramIcon, XIcon, YouTubeIcon } from "@/components/social-icons";
import { NewsletterForm } from "@/components/forms/newsletter-form";

const socialLinks = [
  { href: socials.facebook, label: "Facebook: CorpNation Foundation", Icon: FacebookIcon },
  { href: socials.instagram, label: "Instagram: @corpnationfoundation", Icon: InstagramIcon },
  { href: socials.x, label: "X: @corpnationfoundation", Icon: XIcon },
  { href: socials.youtube, label: "YouTube: CorpNation Foundation", Icon: YouTubeIcon },
];

export function SiteFooter() {
  return (
    <footer className="bg-ink text-ink-foreground">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-16 sm:grid-cols-2 lg:grid-cols-4">
        <div className="flex flex-col gap-4">
          <p className="flex items-center gap-3 font-[family-name:var(--font-heading)] text-lg font-bold">
            <DiamondMark className="text-primary" />
            CorpNation Foundation
          </p>
          <p className="text-sm leading-relaxed text-ink-foreground/70">
            A Ghanaian environmental conservation NGO turning plastic waste into opportunity through the 4R+ Climate
            Project: Reduce, Reuse, Recycle, Recover.
          </p>
        </div>

        <div className="flex flex-col gap-4">
          <h2 className="text-sm font-semibold uppercase tracking-widest text-ink-foreground/60">Quick Links</h2>
          <ul className="flex flex-col gap-2 text-sm">
            {navLinks.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="text-ink-foreground/80 hover:text-ink-foreground">
                  {l.label}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/get-involved" className="text-ink-foreground/80 hover:text-ink-foreground">
                Get Involved
              </Link>
            </li>
          </ul>
        </div>

        <div className="flex flex-col gap-4">
          <h2 className="text-sm font-semibold uppercase tracking-widest text-ink-foreground/60">Social Media</h2>
          <ul className="flex gap-2">
            {socialLinks.map(({ href, label, Icon }) => (
              <li key={href}>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="inline-flex size-10 items-center justify-center rounded-full bg-ink-foreground/10 hover:bg-primary"
                >
                  <Icon />
                </a>
              </li>
            ))}
          </ul>
          <a
            href={socials.yagaInstagram}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-sm text-ink-foreground/80 hover:text-ink-foreground"
          >
            <InstagramIcon className="size-4" /> Yaga Rave: @yagarave_official
          </a>
          <a href={`mailto:${contact.email}`} className="text-sm text-ink-foreground/80 hover:text-ink-foreground">
            {contact.email}
          </a>
        </div>

        <div className="flex flex-col gap-4">
          <h2 className="text-sm font-semibold uppercase tracking-widest text-ink-foreground/60">Newsletter</h2>
          <p className="text-sm leading-relaxed text-ink-foreground/70">
            Hear about cleanups, quizzes and Yaga Rave events first.
          </p>
          <NewsletterForm />
        </div>
      </div>

      <div className="border-t border-ink-foreground/10">
        <div className="mx-auto flex max-w-6xl flex-col items-center gap-3 px-5 py-8 text-center">
          <p className="font-[family-name:var(--font-heading)] text-sm font-extrabold uppercase tracking-[0.2em]">
            Proud Member of CORPNATION HOLDINGS
          </p>
          <p className="text-xs text-ink-foreground/60">
            {"\u00A9"} {new Date().getFullYear()} CorpNation Foundation. All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}

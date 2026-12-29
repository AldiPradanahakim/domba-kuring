import { Instagram, MapPin, MessageCircle } from "lucide-react";
import TapButton from "./TapButton.jsx";
import { useWhatsApp } from "../lib/useWhatsApp.js";
import { useSiteData } from "../context/SiteDataContext.jsx";
import { LOGO_SRC } from "../data/wisataData.js";
import { isSafeUrl } from "../lib/security.js";
import { resolveTokens } from "../data/siteContent.js";

function TikTokIcon({ size = 18, className = "" }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M16.6 5.82A4.28 4.28 0 0 1 15.54 3h-3.09v12.4a2.59 2.59 0 1 1-1.84-2.48V9.76a5.7 5.7 0 1 0 4.94 5.64V9.01a7.3 7.3 0 0 0 4.27 1.37V7.3a4.3 4.3 0 0 1-3.22-1.48Z" />
    </svg>
  );
}

export default function Footer() {
  const openWhatsApp = useWhatsApp();
  const { settings, openHoursParts, content } = useSiteData();
  const { brand, navbar, footer } = content;
  const mapsUrl = settings.googleMapsUrl;
  const instagramUrl = settings.instagramUrl;
  const tiktokUrl = settings.tiktokUrl;
  const mapsSafe = isSafeUrl(mapsUrl);
  const instagramSafe = isSafeUrl(instagramUrl);
  const tiktokSafe = isSafeUrl(tiktokUrl);
  const hoursMain = openHoursParts?.main ?? settings.openHours;
  const hoursNote = openHoursParts?.note ?? "";

  return (
    <footer className="relative overflow-hidden bg-charcoal-soft text-paper">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-20 -top-16 h-64 w-64 rounded-full bg-leaf/20 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-16 bottom-0 h-72 w-72 rounded-full bg-leaf-light/15 blur-3xl"
      />

      <div className="relative mx-auto max-w-6xl px-5 py-14 sm:px-6 sm:py-16">
        <div className="grid gap-10 md:grid-cols-[1.2fr_0.8fr_0.8fr]">
          <div>
            <div className="flex items-center gap-3">
              <img
                src={LOGO_SRC}
                alt=""
                aria-hidden="true"
                width="52"
                height="52"
                className="rounded-full bg-paper-light p-1 object-contain shadow-card"
                style={{ width: 52, height: 52 }}
              />
              <p className="font-heading text-xl font-extrabold tracking-tight">
                {brand.prefix} <span className="text-turmeric-light">{brand.accent}</span>
              </p>
            </div>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-paper/70">
              {footer.description}
            </p>

            <div className="mt-5 flex flex-wrap gap-2">
              <TapButton
                type="button"
                onClick={() => openWhatsApp(footer.whatsappMessage)}
                className="btn-turmeric !px-5 !py-2.5"
              >
                <MessageCircle size={17} aria-hidden="true" />
                {footer.whatsappLabel}
              </TapButton>
              {instagramSafe && (
                <TapButton
                  as="a"
                  href={instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn border-2 border-paper/25 text-paper hover:border-turmeric-light hover:text-turmeric-light !px-5 !py-2.5"
                >
                  <Instagram size={17} aria-hidden="true" />
                  {footer.instagramLabel}
                </TapButton>
              )}
              {tiktokSafe && (
                <TapButton
                  as="a"
                  href={tiktokUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn border-2 border-paper/25 text-paper hover:border-turmeric-light hover:text-turmeric-light !px-5 !py-2.5"
                >
                  <TikTokIcon size={17} />
                  {footer.tiktokLabel}
                </TapButton>
              )}
            </div>
          </div>

          <nav aria-label="Navigasi footer">
            <p className="font-heading text-xs font-bold uppercase tracking-[0.2em] text-turmeric-light">
              {footer.exploreTitle}
            </p>
            <ul className="mt-4 flex flex-col gap-2.5">
              {navbar.links.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-paper/75 transition-colors hover:text-turmeric-light"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="#kalkulator"
                  className="text-sm text-paper/75 transition-colors hover:text-turmeric-light"
                >
                  {footer.extraLinkLabel}
                </a>
              </li>
            </ul>
          </nav>

          <div>
            <p className="font-heading text-xs font-bold uppercase tracking-[0.2em] text-turmeric-light">
              {footer.visitTitle}
            </p>
            <p className="mt-4 text-sm leading-relaxed text-paper/75">
              {settings.address}
            </p>
            <p className="mt-3 text-sm text-paper/75">
              <span className="font-semibold text-paper">{hoursMain}</span>
              {hoursNote && (
                <>
                  <br />
                  <span className="text-paper/55">{hoursNote}</span>
                </>
              )}
            </p>
            {mapsSafe && (
              <a
                href={mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center gap-1.5 font-heading text-sm font-bold text-turmeric-light hover:underline"
              >
                <MapPin size={16} aria-hidden="true" />
                {footer.mapsLabel}
              </a>
            )}
          </div>
        </div>

        {(footer.creditTitle ||
          footer.creditProgram ||
          footer.creditLecturer ||
          footer.creditTeam) && (
          <div className="mt-12 rounded-2xl border border-paper/10 bg-paper/5 px-5 py-4 text-xs leading-relaxed text-paper/70 sm:px-6 sm:py-5 sm:text-[13px]">
            {footer.creditTitle && (
              <p className="font-heading text-[13px] font-bold leading-snug text-turmeric-light sm:text-sm">
                {footer.creditTitle}
              </p>
            )}
            {footer.creditProgram && (
              <p className="mt-2">{footer.creditProgram}</p>
            )}
            {footer.creditLecturer && (
              <p className="mt-1.5">
                {footer.creditLecturerLabel && (
                  <span className="font-heading font-bold text-turmeric-light">
                    {footer.creditLecturerLabel}:{" "}
                  </span>
                )}
                {footer.creditLecturer}
              </p>
            )}
            {footer.creditTeam && (
              <p className="mt-1.5">
                {footer.creditTeamLabel && (
                  <span className="font-heading font-bold text-turmeric-light">
                    {footer.creditTeamLabel}:{" "}
                  </span>
                )}
                {footer.creditTeam}
              </p>
            )}
          </div>
        )}

        <div className="mt-8 flex flex-col gap-2 border-t border-paper/10 pt-6 text-xs text-paper/50 sm:flex-row sm:items-center sm:justify-between">
          <p>{resolveTokens(footer.copyrightText, settings)}</p>
          <p>{footer.copyrightExtra}</p>
        </div>
      </div>
    </footer>
  );
}

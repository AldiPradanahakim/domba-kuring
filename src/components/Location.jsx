import { MapPin, Clock, Navigation } from "lucide-react";
import Reveal from "./Reveal.jsx";
import TapButton from "./TapButton.jsx";
import { useSiteData } from "../context/SiteDataContext.jsx";
import { BOOKING_STEPS } from "../data/wisataData.js";
import { isSafeUrl } from "../lib/security.js";

export default function Location() {
  const { settings, openHoursParts } = useSiteData();
  const mapsUrl = settings.googleMapsUrl;
  const hoursMain = openHoursParts?.main ?? settings.openHours;
  const hoursNote = openHoursParts?.note;
  const mapSrc =
    "https://maps.google.com/maps?q=Bukit%20Domba%20Kuring%20Tanjungkerta%20Sumedang&t=&z=15&ie=UTF8&iwloc=&output=embed";
  return (
    <section
      id="lokasi"
      aria-labelledby="lokasi-title"
      className="relative overflow-hidden bg-paper py-20 sm:py-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 bottom-0 h-80 w-80 rounded-full bg-leaf-light/15 blur-3xl"
      />
      <div className="relative mx-auto max-w-6xl px-5 sm:px-6">
        <Reveal className="max-w-2xl">
          <p className="eyebrow">Rencana kunjungan</p>
          <h2 id="lokasi-title" className="section-title mt-2">
            Booking cuma 3 langkah
          </h2>
          <p className="mt-4 text-charcoal-muted">
            Gampang, tanpa aplikasi tambahan. Tinggal pilih, chat, lalu datang.
          </p>
        </Reveal>

        <ol className="mt-8 grid gap-4 sm:grid-cols-3">
          {BOOKING_STEPS.map((step, index) => (
            <Reveal key={step.step} delay={index * 0.08} as="li">
              <div className="h-full rounded-[1.5rem] border border-charcoal/10 bg-paper-light p-6 shadow-card">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-turmeric font-heading text-base font-extrabold text-charcoal">
                  {step.step}
                </span>
                <h3 className="mt-4 font-heading text-xl font-extrabold leading-tight">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-charcoal-muted">
                  {step.description}
                </p>
              </div>
            </Reveal>
          ))}
        </ol>

        <div className="mt-16 grid items-center gap-10 lg:grid-cols-[1fr_1fr]">
          <Reveal>
            <p className="eyebrow">Lokasi</p>
            <h2 className="section-title mt-2">Cara ke sini</h2>

            <div className="mt-6 flex items-start gap-3">
              <span className="mt-0.5 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-leaf/15 text-leaf">
                <MapPin size={20} aria-hidden="true" />
              </span>
              <div>
                <p className="font-heading text-xs font-bold uppercase tracking-[0.18em] text-charcoal-muted">
                  Alamat
                </p>
                <p className="mt-1 max-w-md text-base font-medium leading-relaxed">
                  {settings.address}
                </p>
              </div>
            </div>

            <div className="mt-5 flex items-start gap-3">
              <span className="mt-0.5 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-leaf/15 text-leaf">
                <Clock size={20} aria-hidden="true" />
              </span>
              <div>
                <p className="font-heading text-xs font-bold uppercase tracking-[0.18em] text-charcoal-muted">
                  Jam buka
                </p>
                <p className="mt-1 text-base font-medium leading-relaxed">
                  {hoursMain}
                  {hoursNote !== "" && (
                    <span className="mt-1 block text-sm font-normal text-charcoal-muted">
                      {hoursNote || "Khusus camping malam tetap dilayani."}
                    </span>
                  )}
                </p>
              </div>
            </div>

            {isSafeUrl(mapsUrl) && (
              <TapButton
                as="a"
                href={mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary mt-7"
              >
                <Navigation size={18} aria-hidden="true" />
                Buka di Google Maps
              </TapButton>
            )}
          </Reveal>

          <Reveal delay={0.1}>
            <figure className="relative mx-auto max-w-lg">
              <div className="overflow-hidden rounded-[1.75rem] border border-charcoal/10 bg-paper-light shadow-lift">
                <iframe
                  title="Peta lokasi Bukit Domba Kuring"
                  src={mapSrc}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                  className="aspect-[4/3] w-full border-0"
                />
              </div>
              <div className="absolute -bottom-4 left-4 right-4 flex items-center justify-between gap-3 rounded-2xl bg-charcoal px-4 py-3 text-paper shadow-lift sm:left-6 sm:right-auto sm:gap-5">
                <span className="flex items-center gap-2 font-heading text-sm font-bold">
                  <MapPin size={16} aria-hidden="true" className="text-turmeric-light" />
                  Tanjungkerta, Sumedang
                </span>
                <span className="hidden font-heading text-xs font-semibold text-paper/60 sm:inline">
                  {hoursMain}
                </span>
              </div>
            </figure>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

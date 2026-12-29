import {
  HERO_IMAGE,
  SITE_NAME,
  SITE_GREETING,
  SITE_TAGLINE,
} from "./data/wisataData.js";

export default function App() {
  return (
    <main className="min-h-screen paper-texture">
      <header className="mx-auto flex max-w-6xl items-center gap-3 px-6 py-6">
        <img src="/images/LOGO.png" alt={SITE_NAME} className="h-12 w-12 rounded-full bg-paper-light object-contain p-1" />
        <span className="font-heading text-lg font-extrabold">{SITE_NAME}</span>
      </header>
      <section className="mx-auto grid max-w-6xl items-center gap-10 px-6 py-16 lg:grid-cols-2">
        <div>
          <p className="eyebrow">{SITE_GREETING}</p>
          <h1 className="section-title mt-3">{SITE_NAME}</h1>
          <p className="mt-4 max-w-md text-lg text-charcoal-muted">{SITE_TAGLINE}</p>
        </div>
        <img
          src={HERO_IMAGE.src}
          alt={HERO_IMAGE.alt}
          className="polaroid w-full -rotate-1 rounded-sm object-cover"
        />
      </section>
    </main>
  );
}

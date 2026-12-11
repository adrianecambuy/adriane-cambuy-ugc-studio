import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight, MessageCircle, Sparkles, Star } from "lucide-react";
import { ShortCard } from "@/components/ShortCard";
import { formats, instagramVideos, site, steps, testimonials, videos } from "@/content/site";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Adriane Cambuy · Vídeos UGC que vendem" },
      { name: "description", content: "Criadora de conteúdo UGC: vídeos autênticos para Reels, TikTok e anúncios que geram confiança e vendas." },
      { property: "og:title", content: "Adriane Cambuy · Vídeos UGC que vendem" },
      { property: "og:description", content: "Vídeos autênticos para Reels, TikTok e anúncios. Peça seu orçamento." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Cta({ children = "Pedir orçamento no WhatsApp", dark = false }: { children?: string; dark?: boolean }) {
  return (
    <a
      href={site.whatsapp}
      target="_blank"
      rel="noreferrer"
      className={`inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold transition-transform hover:-translate-y-0.5 ${
        dark ? "bg-background text-foreground" : "bg-primary text-primary-foreground"
      }`}
    >
      <MessageCircle className="size-4" /> {children}
    </a>
  );
}

function Index() {
  return (
    <main className="font-sans">
      <header className="sticky top-0 z-30 border-b bg-background/85 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3">
          <a href="#topo" className="font-display text-2xl">Adriane Cambuy<span className="text-primary">.</span></a>
          <nav className="hidden gap-6 text-sm md:flex">
            <a href="#videos">Vídeos</a><a href="#formatos">Formatos</a><a href="#processo">Como funciona</a><a href="#sobre">Sobre</a><a href="/terapias">Terapias</a>
          </nav>
          <a href={site.whatsapp} target="_blank" rel="noreferrer" className="rounded-full bg-ink px-4 py-2 text-xs font-semibold text-ink-foreground">Orçamento</a>
        </div>
      </header>

      {/* TOPO */}
      <section id="topo" className="mx-auto grid max-w-6xl gap-10 px-5 pb-16 pt-12 md:grid-cols-[1.2fr_1fr] md:pt-20">
        <div className="flex flex-col justify-center">
          <span className="inline-flex w-fit items-center gap-2 rounded-full bg-accent px-3 py-1 text-xs font-semibold text-accent-foreground">
            <span className="size-2 animate-pulse rounded-full bg-primary" /> Agenda aberta para novas marcas
          </span>
          <h1 className="mt-6 font-display text-5xl leading-[0.95] md:text-7xl">
            Vídeos que parecem <em className="text-primary">indicação de amiga</em> — e vendem como anúncio.
          </h1>
          <p className="mt-6 max-w-lg text-lg text-muted-foreground">
            Sou criadora de conteúdo UGC. Transformo seu produto em vídeos verticais autênticos para Reels, TikTok e tráfego pago.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Cta />
            <a href="#videos" className="inline-flex items-center gap-1 text-sm font-semibold underline underline-offset-4">Ver portfólio <ArrowUpRight className="size-4" /></a>
          </div>
          <dl className="mt-10 grid grid-cols-3 gap-4 border-t pt-6">
            {site.stats.map((s) => (
              <div key={s.label}><dt className="font-display text-3xl">{s.value}</dt><dd className="text-xs text-muted-foreground">{s.label}</dd></div>
            ))}
          </dl>
        </div>
        <div className="relative mx-auto w-full max-w-sm">
          <div className="absolute -inset-3 rotate-3 rounded-[2rem] bg-secondary" />
          <div className="relative aspect-[9/16] w-full overflow-hidden rounded-[2rem] bg-ink shadow-xl">
            <video
              src="/videos/ugc/manifesto-ugc.mp4"
              autoPlay
              muted
              loop
              playsInline
              controls
              className="h-full w-full object-cover"
              aria-label="Manifesto UGC — Adriane Cambuy"
            />
            <p className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/85 via-ink/40 to-transparent px-5 pb-5 pt-16 text-sm font-semibold text-white">
              Sou a Adriane — vídeos que parecem indicação de amiga e vendem como anúncio
            </p>
          </div>
          <div className="absolute -bottom-5 -left-5 flex items-center gap-2 rounded-2xl bg-card px-4 py-3 shadow-xl">
            <Star className="size-4 fill-primary text-primary" /><span className="text-sm font-semibold">Marcas que voltam a contratar</span>
          </div>
        </div>
      </section>

      {/* FAIXA DE MARCAS */}
      <div className="overflow-hidden border-y bg-ink py-4 text-ink-foreground">
        <div className="flex w-max animate-marquee gap-10 font-display text-2xl">
          {[...site.brands, ...site.brands].map((b, i) => (
            <span key={i} className="flex items-center gap-10">{b}<Sparkles className="size-4 text-primary" /></span>
          ))}
        </div>
      </div>

      {/* VÍDEOS */}
      <section id="videos" className="mx-auto max-w-6xl px-5 py-20">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-primary">Portfólio</p>
            <h2 className="mt-2 font-display text-4xl md:text-5xl">Aperte o play.</h2>
          </div>
          <a href={site.youtube} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-sm font-semibold underline underline-offset-4">Ver tudo no YouTube <ArrowUpRight className="size-4" /></a>
        </div>
        <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {videos.map((v) => <ShortCard key={v.id} {...v} />)}
        </div>
      </section>

      {/* DO INSTAGRAM */}
      <section className="mx-auto max-w-6xl px-5 py-20">
        <p className="text-xs font-semibold uppercase tracking-widest text-primary">Do Instagram</p>
        <h2 className="mt-2 font-display text-4xl md:text-5xl">Os vídeos que estão no ar no Instagram.</h2>
        <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {instagramVideos.map((v) => (
            <figure key={v.src} className="group">
              <div className="relative aspect-[9/16] overflow-hidden rounded-2xl bg-ink">
                <video src={v.src} controls preload="metadata" playsInline className="h-full w-full object-cover" aria-label={v.title} />
                <span className="absolute left-3 top-3 rounded-full bg-background/90 px-2.5 py-1 text-[11px] font-semibold text-foreground">{v.tag}</span>
              </div>
              <figcaption className="mt-2 text-sm font-medium leading-snug">{v.title}</figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* FORMATOS */}
      <section id="formatos" className="bg-secondary/50 py-20">
        <div className="mx-auto max-w-6xl px-5">
          <p className="text-xs font-semibold uppercase tracking-widest text-primary">O que eu entrego</p>
          <h2 className="mt-2 max-w-2xl font-display text-4xl md:text-5xl">Formatos que estão em alta e convertem.</h2>
          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {formats.map((f, i) => (
              <article key={f.title} className="rounded-2xl border bg-card p-6">
                <span className="font-display text-3xl text-primary">0{i + 1}</span>
                <h3 className="mt-3 text-lg font-semibold">{f.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{f.text}</p>
              </article>
            ))}
          </div>
          <div className="mt-10 flex flex-wrap gap-2">
            {site.niches.map((n) => <span key={n} className="rounded-full border bg-background px-4 py-1.5 text-sm">{n}</span>)}
          </div>
        </div>
      </section>

      {/* PROCESSO */}
      <section id="processo" className="mx-auto max-w-6xl px-5 py-20">
        <p className="text-xs font-semibold uppercase tracking-widest text-primary">Como funciona</p>
        <h2 className="mt-2 font-display text-4xl md:text-5xl">Você envia o produto. Eu cuido do resto.</h2>
        <ol className="mt-10 grid gap-6 md:grid-cols-4">
          {steps.map((s) => (
            <li key={s.n} className="border-t-2 border-foreground pt-4">
              <span className="text-xs font-semibold text-muted-foreground">{s.n}</span>
              <h3 className="mt-1 text-lg font-semibold">{s.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{s.text}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* DEPOIMENTOS */}
      <section className="bg-ink py-20 text-ink-foreground">
        <div className="mx-auto max-w-6xl px-5">
          <h2 className="font-display text-4xl md:text-5xl">O que as marcas dizem</h2>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {testimonials.map((t) => (
              <blockquote key={t.brand} className="rounded-2xl border border-ink-foreground/15 p-6">
                <p className="font-display text-xl leading-snug">“{t.quote}”</p>
                <footer className="mt-4 text-sm font-semibold text-primary">— {t.brand}</footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      {/* SOBRE */}
      <section id="sobre" className="mx-auto grid max-w-6xl gap-10 px-5 py-20 md:grid-cols-2">
        <h2 className="font-display text-4xl md:text-5xl">Oi, eu sou a Adriane <span className="text-primary">✦</span></h2>
        <div className="space-y-4 text-muted-foreground">
          <p>Tenho 30 anos, sou do Paraná e uso 12 anos de experiência em comunicação e vendas para criar conteúdos autênticos, humanizados e com potencial real de conversão.</p>
          <p>Uno naturalidade e estratégia: cada vídeo nasce de um gancho pensado para prender a atenção e terminar em ação.</p>
          <div className="flex flex-wrap gap-2 pt-2">
            {site.equipment.map((e) => <span key={e} className="rounded-full bg-muted px-3 py-1 text-xs font-medium text-foreground">{e}</span>)}
          </div>
        </div>
      </section>

      {/* CTA FINAL */}
      <section className="px-5 pb-20">
        <div className="mx-auto max-w-6xl rounded-[2rem] bg-primary px-6 py-16 text-center text-primary-foreground">
          <h2 className="mx-auto max-w-3xl font-display text-4xl md:text-6xl">Vamos criar o próximo vídeo que vende o seu produto?</h2>
          <p className="mx-auto mt-4 max-w-xl opacity-90">Me envie seu briefing e receba uma proposta sob medida para a sua marca.</p>
          <div className="mt-8"><Cta dark /></div>
        </div>
      </section>

      <footer className="border-t py-8 text-center text-xs text-muted-foreground">
        © {new Date().getFullYear()} {site.name} · {site.location} · <a href="/terapias" className="font-semibold underline underline-offset-4">Terapias integrativas</a>
      </footer>
    </main>
  );
}

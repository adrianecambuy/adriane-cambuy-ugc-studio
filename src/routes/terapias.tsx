import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/terapias")({
  head: () => ({
    meta: [
      { title: "Terapias integrativas | @adricambuy" },
      {
        name: "description",
        content:
          "Tameana, Fluxoterapia, Mapeamento Sistêmico, Massagem Integrativa e Formação Tameana.",
      },
      { property: "og:title", content: "Terapias integrativas | @adricambuy" },
      {
        property: "og:description",
        content:
          "Terapias integrativas para o corpo, as emoções e a energia. Volte para o seu próprio centro.",
      },
      { property: "og:type", content: "website" },
    ],
  }),
  component: Terapias,
});

const ZAP = "https://wa.me/5546988372803";

const quiz = [
  {
    q: "Quero silenciar e voltar ao meu centro",
    therapy: "Tameana",
    anchor: "#tameana",
    zap: `${ZAP}?text=Ol%C3%A1%21%20Fiz%20o%20teste%20no%20site%20e%20quero%20saber%20mais%20sobre%20Tameana.`,
  },
  {
    q: "Sinto minha energia desorganizada",
    therapy: "Fluxoterapia",
    anchor: "#fluxoterapia",
    zap: `${ZAP}?text=Ol%C3%A1%21%20Fiz%20o%20teste%20no%20site%20e%20quero%20saber%20mais%20sobre%20Fluxoterapia.`,
  },
  {
    q: "Percebo padrões que se repetem na minha vida",
    therapy: "Mapeamento Sistêmico",
    anchor: "#mapeamento",
    zap: `${ZAP}?text=Ol%C3%A1%21%20Fiz%20o%20teste%20no%20site%20e%20quero%20saber%20mais%20sobre%20Mapeamento%20Sist%C3%AAmico.`,
  },
  {
    q: "Quero relaxar e cuidar do corpo",
    therapy: "Massagem Integrativa",
    anchor: "#massagem",
    zap: `${ZAP}?text=Ol%C3%A1%21%20Fiz%20o%20teste%20no%20site%20e%20quero%20saber%20mais%20sobre%20Massagem%20Integrativa.`,
  },
  {
    q: "Quero aprender para conduzir atendimentos",
    therapy: "Formação Tameana",
    anchor: "#formacao",
    zap: `${ZAP}?text=Ol%C3%A1%21%20Fiz%20o%20teste%20no%20site%20e%20quero%20saber%20mais%20sobre%20Forma%C3%A7%C3%A3o%20Tameana%20%28datas%20e%20valor%29.`,
  },
];

const services = [
  {
    id: "tameana",
    img: "/terapias/img/tameana.jpg",
    alt: "Cristais sobre um tecido colorido, com o nome Tameana",
    name: "Tameana",
    sub: "Terapia multidimensional com cristais",
    frase:
      "Um convite ao silêncio interno, à reconexão e ao realinhamento vibracional.",
    text: "Uma experiência terapêutica para quem deseja voltar ao próprio centro.",
    price: "R$ 144",
    cta: "Quero a Tameana",
    zap: `${ZAP}?text=Ol%C3%A1%21%20Quero%20agendar%20a%20Tameana.`,
  },
  {
    id: "fluxoterapia",
    img: "/terapias/img/fluxo.jpg",
    alt: "Atendimento de Fluxoterapia com imposição de mãos",
    name: "Fluxoterapia",
    sub: "Imposição de mãos para reequilíbrio energético",
    frase:
      "Quando a energia interna está desorganizada, isso reverbera em pensamentos, emoções e escolhas.",
    text: "A Fluxoterapia é um espaço terapêutico de harmonização e realinhamento. Se você sente necessidade de reorganizar sua energia, me chama 💜",
    price: "R$ 144",
    cta: "Quero a Fluxoterapia",
    zap: `${ZAP}?text=Ol%C3%A1%21%20Quero%20agendar%20a%20Fluxoterapia.`,
  },
  {
    id: "mapeamento",
    img: "/terapias/img/mapa.jpg",
    alt: "Terapeuta sorrindo, com o nome Mapeamento Sistêmico",
    name: "Mapeamento Sistêmico",
    sub: "Investigação, clareza e consciência",
    frase: "Nem sempre o que te trava começou em você.",
    text: "Muitas vezes, padrões emocionais e familiares silenciosos continuam reverberando e influenciando áreas como relacionamentos, dinheiro, autoestima e prosperidade. Um primeiro passo para compreender o que pode estar sendo repetido e abrir novos caminhos internos.",
    price: "R$ 147",
    cta: "Quero meu Mapeamento",
    zap: `${ZAP}?text=Ol%C3%A1%21%20Quero%20agendar%20o%20Mapeamento%20Sist%C3%AAmico.`,
  },
];

const packages = [
  {
    name: "1 sessão",
    price: "R$ 177",
    per: "R$ 177 por sessão",
    save: "",
    zap: `${ZAP}?text=Ol%C3%A1%21%20Quero%20agendar%20a%20Massagem%20Integrativa%20%281%20sess%C3%A3o%29.`,
  },
  {
    name: "5 sessões",
    price: "R$ 675",
    per: "R$ 135 por sessão",
    save: "Economia de R$ 210",
    zap: `${ZAP}?text=Ol%C3%A1%21%20Quero%20agendar%20a%20Massagem%20Integrativa%20%285%20sess%C3%B5es%29.`,
  },
  {
    name: "10 sessões",
    price: "R$ 1.250",
    per: "R$ 125 por sessão",
    save: "Economia de R$ 520",
    zap: `${ZAP}?text=Ol%C3%A1%21%20Quero%20agendar%20a%20Massagem%20Integrativa%20%2810%20sess%C3%B5es%29.`,
  },
];

const therapyVideos = [
  {
    src: "/videos/terapias/fluxo-missao.mp4",
    caption: "Fluxoterapia — Missão de alma · 21/04/2023 · 127 curtidas · 20 comentários",
  },
  {
    src: "/videos/terapias/fluxo-o-que-e.mp4",
    caption: "Fluxoterapia — O que é a Fluxoterapia · 01/05/2023 · 57 curtidas · 4 comentários",
  },
  {
    src: "/videos/terapias/tameana.mp4",
    caption: "Tameana — técnica com cristais · 21/12/2022 · 17 curtidas",
  },
  {
    src: "/videos/terapias/massagem-pedras.mp4",
    caption: "Massagem — Pedras Quentes e Pantalas · 05/02/2024 · 28 curtidas · 8 comentários",
  },
  {
    src: "/videos/terapias/massagem-pausa.mp4",
    caption: "Massagem — Seu corpo está pedindo uma pausa · 11/12/2026 · 14 curtidas",
  },
  {
    src: "/videos/terapias/retorno-atendimentos.mp4",
    caption: "Retorno aos atendimentos — Francisco Beltrão · 08/12/2026 · 13 curtidas · 3 comentários",
  },
];

function Terapias() {
  return (
    <main className="bg-[#230b2e] font-sans text-white">
      <div className="mx-auto max-w-6xl px-5 py-4 text-sm">
        <a href="/" className="font-semibold underline underline-offset-4">
          ← Voltar para adrianecambuy.com.br — vídeos UGC
        </a>
      </div>

      {/* HERO */}
      <header className="relative overflow-hidden bg-[#3b1950] px-5 py-24 text-center">
        <span aria-hidden className="absolute left-[12%] top-[9%] text-2xl text-white">✦</span>
        <span aria-hidden className="absolute right-[10%] top-[18%] text-2xl text-[#b357bd]">✦</span>
        <span aria-hidden className="absolute bottom-[16%] left-[8%] text-2xl text-[#b357bd]">✦</span>
        <span aria-hidden className="absolute bottom-[10%] right-[18%] text-2xl text-white">✦</span>
        <h1 className="mx-auto max-w-3xl font-display text-5xl leading-tight md:text-7xl">
          Volte para o seu próprio centro
        </h1>
        <p className="mx-auto mt-5 max-w-xl text-lg opacity-90">
          Terapias integrativas para o corpo, as emoções e a energia.
        </p>
        <a
          href="#teste"
          className="mt-8 inline-block rounded-full bg-white px-7 py-3.5 font-semibold text-[#3b1950]"
        >
          Descobrir qual é para mim
        </a>
      </header>

      {/* QUIZ */}
      <section id="teste" className="bg-[#ecdff5] px-5 py-16 text-center text-[#3b1950]">
        <div className="mx-auto max-w-2xl">
          <h2 className="font-display text-4xl md:text-5xl">O que você está buscando hoje?</h2>
          <p className="mt-3">Toque na frase que mais combina com você.</p>
          <div className="mt-8 space-y-3 text-left">
            {quiz.map((item) => (
              <details key={item.q} className="rounded-2xl bg-white p-1">
                <summary className="cursor-pointer rounded-2xl px-5 py-4 font-semibold">
                  {item.q}
                </summary>
                <div className="px-5 pb-5">
                  <p>
                    Seu caminho pode ser: <strong>{item.therapy}</strong>
                  </p>
                  <div className="mt-3 flex flex-wrap items-center gap-4">
                    <a href={item.anchor} className="font-semibold underline underline-offset-4">
                      Conhecer
                    </a>
                    <a
                      href={item.zap}
                      target="_blank"
                      rel="noreferrer"
                      className="rounded-full bg-[#3b1950] px-5 py-2.5 text-sm font-semibold text-white"
                    >
                      Falar no WhatsApp
                    </a>
                  </div>
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* VÍDEOS */}
      <section id="videos" className="mx-auto max-w-6xl px-5 py-16 text-center">
        <h2 className="font-display text-4xl md:text-5xl">Veja como é um atendimento</h2>
        <p className="mt-3 opacity-90">Vídeos mostrando cada terapia na prática — aperte o play.</p>
        <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3">
          {therapyVideos.map((v) => (
            <figure key={v.src} className="text-left">
              <div className="aspect-[9/16] overflow-hidden rounded-2xl bg-black">
                <video
                  src={v.src}
                  controls
                  preload="metadata"
                  playsInline
                  className="h-full w-full object-cover"
                />
              </div>
              <figcaption className="mt-2 text-sm leading-snug opacity-90">
                {v.caption}
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* SERVIÇOS */}
      <section className="mx-auto max-w-6xl px-5 py-16">
        <div className="space-y-16">
          {services.map((s) => (
            <article key={s.id} id={s.id} className="flex flex-wrap items-center gap-10">
              <img
                src={s.img}
                alt={s.alt}
                loading="lazy"
                className="mx-auto w-full max-w-md rounded-3xl"
              />
              <div className="min-w-0 flex-1 basis-72">
                <h2 className="font-display text-4xl md:text-5xl">{s.name}</h2>
                <p className="mt-2 font-semibold text-[#d8a9e2]">{s.sub}</p>
                <p className="mt-4 font-display text-xl italic">{s.frase}</p>
                <p className="mt-3 opacity-90">{s.text}</p>
                <p className="mt-4 text-4xl font-bold">{s.price}</p>
                <a
                  href={s.zap}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-5 inline-block rounded-full bg-white px-6 py-3 font-semibold text-[#3b1950]"
                >
                  {s.cta}
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* MASSAGEM */}
      <section id="massagem" className="bg-[#ecdff5] px-5 py-16 text-center text-[#3b1950]">
        <div className="mx-auto max-w-6xl">
          <img
            src="/terapias/img/massagem.jpg"
            alt="Terapeuta anotando em sua agenda"
            loading="lazy"
            className="mx-auto h-56 w-56 rounded-full object-cover object-[50%_62%]"
          />
          <h2 className="mt-6 font-display text-4xl md:text-5xl">Massagem Integrativa</h2>
          <p className="mt-3">1h30 de atendimento com drenagem, pedras quentes e pantalas.</p>
          <div className="mt-8 flex flex-wrap justify-center gap-5">
            {packages.map((p) => (
              <div key={p.name} className="flex-1 basis-64 rounded-3xl bg-white p-7">
                <h3 className="text-lg font-semibold">{p.name}</h3>
                <p className="mt-2 text-4xl font-bold">{p.price}</p>
                <p className="mt-1 text-sm">{p.per}</p>
                <p className="mt-1 text-sm font-semibold text-[#7a2f8a]">{p.save || " "}</p>
                <a
                  href={p.zap}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-4 inline-block rounded-full bg-[#3b1950] px-6 py-3 text-sm font-semibold text-white"
                >
                  Quero agendar
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FORMAÇÃO */}
      <section id="formacao" className="bg-[#3b1950] px-5 py-16">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-10">
          <img
            src="/terapias/img/formacao.jpg"
            alt="Formação Tameana"
            loading="lazy"
            className="mx-auto w-full max-w-md rounded-3xl"
          />
          <div className="min-w-0 flex-1 basis-72">
            <h2 className="font-display text-4xl md:text-5xl">Formação Tameana</h2>
            <p className="mt-2 font-semibold text-[#d8a9e2]">Técnica Pleiadiana</p>
            <p className="mt-4 font-display text-xl italic">
              Se existe um chamado em você para trabalhar com expansão de consciência e
              realinhamento energético, talvez seja tempo de aprofundar.
            </p>
            <p className="mt-3 opacity-90">
              A formação em Tameana oferece base, prática e direção para uma condução
              responsável.
            </p>
            <a
              href={`${ZAP}?text=Ol%C3%A1%21%20Quero%20informa%C3%A7%C3%B5es%20sobre%20a%20Forma%C3%A7%C3%A3o%20Tameana%20%28datas%20e%20valor%29.`}
              target="_blank"
              rel="noreferrer"
              className="mt-5 inline-block rounded-full bg-white px-6 py-3 font-semibold text-[#3b1950]"
            >
              Quero saber datas e valor
            </a>
          </div>
        </div>
      </section>

      {/* COMO AGENDAR */}
      <section className="px-5 py-16 text-center">
        <h2 className="font-display text-4xl md:text-5xl">Como agendar</h2>
        <p className="mt-4">
          1. Escolha a terapia &nbsp;•&nbsp; 2. Chame no WhatsApp &nbsp;•&nbsp; 3. Combine o dia
          e o horário
        </p>
        <a
          href={`${ZAP}?text=Ol%C3%A1%21%20Quero%20agendar%20um%20atendimento.`}
          target="_blank"
          rel="noreferrer"
          className="mt-6 inline-block rounded-full bg-white px-7 py-3.5 font-semibold text-[#3b1950]"
        >
          Agendar agora
        </a>
      </section>

      <footer className="px-5 pb-24 pt-10 text-center text-sm opacity-80">
        <p>
          <a
            href="https://www.instagram.com/adricambuy/"
            target="_blank"
            rel="noreferrer"
            className="underline underline-offset-4"
          >
            @adricambuy
          </a>{" "}
          ·{" "}
          <a href="/" className="underline underline-offset-4">
            Vídeos UGC — adrianecambuy.com.br
          </a>
        </p>
        <p className="mt-2">
          As terapias integrativas são complementares e não substituem acompanhamento médico
          ou psicológico.
        </p>
      </footer>

      <a
        href={`${ZAP}?text=Ol%C3%A1%21%20Vim%20pelo%20site%20e%20quero%20saber%20mais.`}
        target="_blank"
        rel="noreferrer"
        className="fixed bottom-4 right-4 rounded-full bg-[#25d366] px-5 py-3.5 font-bold text-[#06301a] shadow-xl"
      >
        WhatsApp
      </a>
    </main>
  );
}

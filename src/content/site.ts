import profile from "@/assets/adriane_profile.jpeg.asset.json";
// ✏️ EDITE AQUI: todos os textos, links e vídeos do site ficam neste arquivo.

export const site = {
  name: "Adriane Cambuy",
  whatsapp: "https://wa.me/message/FEQ2BBKIXH4PC1",
  youtube: "https://youtube.com/@adrianecambuyugc",
photo: "/images/adriane_profile.jpeg",
  location: "Paraná · atendo todo o Brasil",
  stats: [
    { value: "12 anos", label: "em comunicação e vendas" },
    { value: "20+", label: "vídeos publicados" },
    { value: "1,2 mil", label: "views em um único short" },
  ],
  equipment: ["iPhone 14 Pro Max", "Microfone de lapela sem fio", "Iluminação LED", "Tripé"],
  niches: ["Maternidade", "Beleza", "Saúde", "Lifestyle", "Tecnologia", "Casa", "Moda", "Turismo"],
  brands: ["Eudora Siàge", "Potere Semijoias", "Ano Zero", "LD Sports", "Refúgio da Neia", "Energia Solar", "Proteção Veicular"],
};

// Formatos de conteúdo oferecidos (sem preços — orçamento sob medida pelo WhatsApp)
export const formats = [
  { title: "Gancho + demonstração", text: "Os 3 primeiros segundos que seguram o scroll, seguidos do produto em uso real." },
  { title: "Unboxing & primeiras impressões", text: "Reação genuína de quem abre a caixa pela primeira vez." },
  { title: "Problema × solução", text: "A dor do seu cliente e como o seu produto resolve — direto ao ponto." },
  { title: "Storytelling & rotina", text: "Seu produto inserido no dia a dia, como indicação de amiga." },
  { title: "Tutorial / educativo", text: "Explico como usar, benefícios e diferenciais sem parecer anúncio." },
  { title: "Bastidores & trend", text: "Formatos em alta no TikTok e Reels adaptados para a sua marca." },
];

// Vídeos do YouTube. Para adicionar: copie o código do link (youtube.com/shorts/CODIGO).
export const videos = [
  { id: "ID4lOx5mR4k", title: "Eudora Siàge · Ultra Bond Reset", tag: "Beleza" },
  { id: "LDWaWKp7SOk", title: "Refúgio da Neia", tag: "Turismo" },
  { id: "KPVqVSg6I7M", title: "Ano Zero", tag: "Apresentação de marca" },
  { id: "D-eTqNAN4EY", title: "Potere Semijoias", tag: "Moda" },
  { id: "66GIwsJqjnk", title: "Sutiã de amamentação", tag: "Maternidade" },
  { id: "fM6K2MvIbe0", title: "Transformação de cabelo", tag: "Beleza" },
  { id: "Vj-cXzE7HTs", title: "Benefícios da energia solar", tag: "Educativo" },
  { id: "aDHBDL2L9Tc", title: "Madrinha Potere", tag: "Storytelling" },
  { id: "jr86PNXiHNc", title: "Proteção veicular", tag: "Problema × solução" },
  { id: "nSD_jzGXR7w", title: "Kit de conjuntinhos favorito", tag: "Moda infantil" },
  { id: "d1ReWXL_GIw", title: "Campanha de Dia dos Pais", tag: "Campanha" },
  { id: "DPsjXZ7Jo6Y", title: "Visitando Curitiba", tag: "Turismo" },
  { id: "u0danMDw1S8", title: "Coisas que a gente faz no mercado", tag: "Trend" },
];

export const steps = [
  { n: "01", title: "Briefing", text: "Você me conta sobre o produto, o público e o objetivo do vídeo." },
  { n: "02", title: "Roteiro", text: "Crio ganchos e roteiro pensados para reter e converter." },
  { n: "03", title: "Gravação & edição", text: "Gravo, edito e entrego em vertical, pronto para orgânico ou anúncio." },
  { n: "04", title: "Ajustes", text: "Revisão inclusa para o vídeo ficar exatamente como a marca precisa." },
];

export const testimonials = [
  { brand: "Ano Zero", quote: "Elogiaram o vídeo por ficar completo e explicativo, mostrando bem o site da marca e o cupom de desconto." },
  { brand: "Potere", quote: "Destacaram a minha naturalidade ao falar e ao apresentar as peças — exatamente o que busco entregar." },
  { brand: "LD Sports", quote: "Elogiaram minha comunicação e a qualidade do vídeo, do roteiro à edição final." },
];

// Vídeos do Instagram, hospedados no próprio site (public/videos/ugc/).
// Para adicionar: coloque o .mp4 em public/videos/ugc/ e acrescente uma linha aqui.
export const instagramVideos = [
  { src: "/videos/ugc/manifesto-ugc.mp4", title: "Manifesto UGC", tag: "Apresentação · 13/07/2026" },
  { src: "/videos/ugc/eudora-siage.mp4", title: "Eudora Siàge — Ultra Bond Reset", tag: "Beleza · 02/09/2026" },
  { src: "/videos/ugc/usezbaby-1212.mp4", title: "@usezbaby — canguru, promo 12.12", tag: "Maternidade · 10/12/2026" },
  { src: "/videos/ugc/usezbaby-cupom.mp4", title: "@usezbaby — canguru, cupom ADRIANE10", tag: "Maternidade · 01/11/2026" },
  { src: "/videos/ugc/potere.mp4", title: "Potere Semijoias — unboxing", tag: "Moda · 21/07/2026" },
  { src: "/videos/ugc/ano-zero.mp4", title: "Ano Zero — macacões para bebê", tag: "Maternidade · 16/08/2026" },
  { src: "/videos/ugc/dalle.mp4", title: "Dalle Supermercados — Dia dos Pais", tag: "Campanha · 08/08/2026" },
  { src: "/videos/ugc/bastidores.mp4", title: "Bastidores da criação UGC", tag: "Bastidores · 15/07/2026" },
  { src: "/videos/ugc/dbianco-cachos.mp4", title: "D'Bianco — kit cachos", tag: "Beleza · 16/09/2026" },
  { src: "/videos/ugc/sanchz-banheiro.mp4", title: "Sanchz — kit de banheiro", tag: "Casa · 30/09/2026" },
  { src: "/videos/ugc/lectra.mp4", title: "Lectra — app de estudos", tag: "Tecnologia · 22/10/2026" },
];

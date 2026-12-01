import { useState } from "react";
import { Play } from "lucide-react";

// Mostra a capa do vídeo e só carrega o player do YouTube ao clicar.
export function ShortCard({ id, title, tag }: { id: string; title: string; tag: string }) {
  const [playing, setPlaying] = useState(false);
  return (
    <figure className="group">
      <div className="relative aspect-[9/16] overflow-hidden rounded-2xl bg-ink">
        {playing ? (
          <iframe
            className="absolute inset-0 h-full w-full"
            src={`https://www.youtube.com/embed/${id}?autoplay=1&rel=0`}
            title={title}
            allow="autoplay; encrypted-media; picture-in-picture"
            allowFullScreen
          />
        ) : (
          <button type="button" onClick={() => setPlaying(true)} aria-label={`Assistir: ${title}`} className="absolute inset-0 h-full w-full">
            <img
              src={`https://i.ytimg.com/vi/${id}/oar2.jpg`}
              onError={(e) => { e.currentTarget.src = `https://i.ytimg.com/vi/${id}/hqdefault.jpg`; }}
              alt=""
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <span className="absolute inset-0 bg-linear-to-t from-ink/80 via-transparent to-transparent" />
            <span className="absolute left-3 top-3 rounded-full bg-background/90 px-2.5 py-1 text-[11px] font-semibold text-foreground">{tag}</span>
            <span className="absolute bottom-3 right-3 grid size-11 place-items-center rounded-full bg-primary text-primary-foreground shadow-lg">
              <Play className="size-5 fill-current" />
            </span>
          </button>
        )}
      </div>
      <figcaption className="mt-2 text-sm font-medium leading-snug">{title}</figcaption>
    </figure>
  );
}

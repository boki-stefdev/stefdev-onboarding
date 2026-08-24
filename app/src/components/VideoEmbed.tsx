interface VideoEmbedProps {
  youtubeId: string
  title: string
}

function youtubeWatchUrl(youtubeId: string): string {
  return `https://www.youtube.com/watch?v=${youtubeId}`
}

export function VideoEmbed({ youtubeId, title }: VideoEmbedProps) {
  const watchUrl = youtubeWatchUrl(youtubeId)

  return (
    <div className="my-6">
      <p className="text-sm text-slate-500 mb-2">📺 {title}</p>
      <div className="relative w-full aspect-video rounded-lg overflow-hidden border border-stef-200 bg-white shadow-sm">
        <iframe
          className="absolute inset-0 w-full h-full"
          src={`https://www.youtube-nocookie.com/embed/${youtubeId}`}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      </div>
      <p className="mt-2 text-sm">
        <a
          href={watchUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="text-stef-600 hover:text-stef-800 hover:underline"
        >
          Ako video ne radi u pregledaču, otvori na YouTube-u →
        </a>
      </p>
    </div>
  )
}

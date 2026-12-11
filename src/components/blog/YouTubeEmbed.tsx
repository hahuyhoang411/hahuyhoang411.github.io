interface YouTubeEmbedProps {
  videoId: string;
  title?: string;
  caption?: string;
}

export default function YouTubeEmbed({ videoId, title = "YouTube video", caption }: YouTubeEmbedProps) {
  return (
    <div className="video-container">
      <iframe
        src={`https://www.youtube-nocookie.com/embed/${videoId}`}
        title={title}
        className="aspect-video w-full rounded-lg shadow-lg"
        loading="lazy"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen"
        allowFullScreen
      />
      {caption && <p className="video-caption">{caption}</p>}
    </div>
  );
}

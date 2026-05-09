interface Props {
  src: string;
  title?: string;
}

export default function VideoPlayer({ src, title = 'Video Player' }: Props) {
  return (
    <div className="relative w-full bg-black" style={{ paddingBottom: '56.25%' }}>
      <iframe
        src={src}
        title={title}
        className="absolute inset-0 w-full h-full"
        allowFullScreen
        allow="autoplay; fullscreen; picture-in-picture"
        loading="lazy"
      />
    </div>
  );
}

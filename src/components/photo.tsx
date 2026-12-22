import { img, type ImageName } from "@/lib/images";

type Props = {
  name: ImageName;
  alt: string;
  className?: string;
  sizes?: string;
  priority?: boolean;
};

/** A prepared photograph with srcset. Plain <img>, so it works on any static host. */
export function Photo({ name, alt, className, sizes = "100vw", priority = false }: Props) {
  const i = img(name);
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={i.src}
      srcSet={i.srcSet}
      sizes={sizes}
      width={i.width}
      height={i.height}
      alt={alt}
      className={className}
      loading={priority ? "eager" : "lazy"}
      decoding="async"
      fetchPriority={priority ? "high" : undefined}
    />
  );
}

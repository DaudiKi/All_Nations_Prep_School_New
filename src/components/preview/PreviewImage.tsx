import type { ImgHTMLAttributes } from "react";

type Props = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height"> & {
  src: string | { src: string };
  width?: number | string;
  height?: number | string;
  /* Swallowed: these only mean anything to the real image pipeline. */
  priority?: boolean;
  unoptimized?: boolean;
  quality?: number;
  fill?: boolean;
  placeholder?: string;
  blurDataURL?: string;
  loader?: unknown;
  sizes?: string;
};

/**
 * Stands in for `next/image` in the PREVIEW build.
 *
 * The real component rewrites its `src` to a root-absolute path and preloads
 * it from there, which misses when the export is served from a subfolder.
 * A plain `<img>` keeps the relative path the post-export rewrite wrote, and
 * since the preview already runs unoptimised there is nothing else to lose.
 */
export default function PreviewImage({
  src,
  width,
  height,
  priority: _priority,
  unoptimized: _unoptimized,
  quality: _quality,
  fill: _fill,
  placeholder: _placeholder,
  blurDataURL: _blurDataURL,
  loader: _loader,
  sizes: _sizes,
  alt = "",
  ...rest
}: Props) {
  const url = typeof src === "string" ? src : src.src;
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={url} width={width} height={height} alt={alt} {...rest} />;
}

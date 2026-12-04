import NextImage, { type ImageProps } from "next/image";

/**
 * Drop-in for next/image for assets imported from arobuz.com:
 * - encodes literal spaces / unsafe characters in WordPress file names
 * - serves SVGs unoptimized (the optimizer rejects SVG by design)
 */
export default function RemoteImage(props: ImageProps) {
  const raw = typeof props.src === "string" ? props.src : null;
  if (!raw) return <NextImage {...props} />;
  const src = encodeURI(decodeURI(raw));
  const isSvg = /\.svg(\?|$)/i.test(src);
  return <NextImage {...props} src={src} unoptimized={props.unoptimized || isSvg} />;
}

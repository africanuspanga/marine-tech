import Image, { type ImageProps } from "next/image";
import { photos, type PhotoName } from "@/lib/photos";

type PhotoProps = Omit<ImageProps, "src" | "alt" | "width" | "height" | "placeholder" | "blurDataURL"> & {
  name: PhotoName;
  alt: string;
};

/**
 * next/image backed by the pre-built WebP files in public/img.
 * Pass `fill` + `sizes` for cover images, or nothing for intrinsic size.
 */
export function Photo({ name, alt, fill, ...rest }: PhotoProps) {
  const p = photos[name];
  const size = fill ? { fill: true as const } : { width: p.width, height: p.height };
  return <Image src={`/img/${name}`} alt={alt} placeholder="blur" blurDataURL={p.blur} {...size} {...rest} />;
}

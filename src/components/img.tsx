import Image, { type ImageProps } from "next/image";
import manifest from "@/data/images.json";

export type ImageName = keyof typeof manifest;

type Props = Omit<ImageProps, "src" | "width" | "height" | "placeholder" | "blurDataURL"> & {
  name: ImageName;
};

/** next/image fed by the pre-optimized manifest: responsive srcset + blur placeholder. */
export function Img({ name, fill, alt, ...rest }: Props) {
  const image = manifest[name];
  const src = `${image.src}?max=${image.width}`;
  const size = fill ? { fill: true } : { width: image.width, height: image.height };
  return <Image src={src} alt={alt} placeholder="blur" blurDataURL={image.blur} {...size} {...rest} />;
}

export function imageRatio(name: ImageName) {
  const image = manifest[name];
  return image.height / image.width;
}

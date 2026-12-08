import Image from "next/image";

/** Use the approved delivery image at a shared, responsive display size.
 * These cover assets have no registered width-specific variants.
 * Do not attach a generated srcset of identical files with different width descriptors.
 */
export function DevelopmentBookCover({ src, alt, width = 480, height = 720 }: {
  src: string; alt: string; width?: number; height?: number;
}) {
  return <Image src={src} alt={alt} width={width} height={height}
    className="development-cover" unoptimized priority />;
}

import Image from "next/image";

/** Use the approved delivery image at a shared, responsive display size.
 * These cover assets have no registered width-specific variants.
 * Do not attach a generated srcset of identical files with different width descriptors.
 */
export function DevelopmentBookCover({ src, alt }: { src: string; alt: string }) {
  return <Image src={src} alt={alt} width={480} height={720}
    className="development-cover" unoptimized priority />;
}

import Image from "next/image";

export function PhiTamFamilyPhoto() {
  return (
    <figure style={{ width: "min(100%, 420px)", margin: "1.5rem auto 2rem" }}>
      <Image
        src="/images/phi-tam-family.webp"
        width={1056}
        height={1408}
        alt="A family standing together at the Naval Academy, with two members in white naval uniforms."
        unoptimized
        style={{ display: "block", width: "100%", height: "auto" }}
      />
      <figcaption style={{ marginTop: ".65rem", color: "var(--muted)", fontSize: ".95rem", lineHeight: 1.5, textAlign: "center" }}>
        A family moment at the Naval Academy.
      </figcaption>
    </figure>
  );
}

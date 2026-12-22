import Image from "next/image";

export default function BrandLogo() {
  return (
    <Image
      alt="InspirelyMD Virtual Healthcare"
      className="block h-auto w-40"
      height={160}
      priority
      src="/branding/inspirelymd-logo.webp"
      width={576}
    />
  );
}

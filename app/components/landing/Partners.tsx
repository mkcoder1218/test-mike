import Image from "next/image";

const partners = [
  { name: "telebirr", logo: "/partners-telebirr.svg" },
  { name: "CBE Birr", logo: "/partners-cbebirr.svg" },
  { name: "Chapa", logo: "/partners-chapa.svg" },
  { name: "M-PESA", logo: "/partners-mpesa.svg" },
  { name: "Kacha", logo: "/partners-kacha.svg" },
  { name: "SantimPay", logo: "/partners-santimpay.svg" },
] as const;

export function Partners() {
  return (
    <section className="relative z-30 w-full overflow-hidden border-y border-emerald-950/10 bg-white">
      <div className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-center gap-x-10 gap-y-6 px-6 pb-8 pt-24 md:pt-28">
        {partners.map((partner) => (
          <div
            key={partner.name}
            className="relative h-12 w-24 select-none md:h-14 md:w-28"
          >
            <Image
              src={partner.logo}
              alt={partner.name}
              fill
              className="object-contain"
            />
          </div>
        ))}
      </div>
    </section>
  );
}

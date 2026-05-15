import Image from "next/image";

export function About() {
  return (
    <section id="about" className="w-full bg-[#f4ffe6] py-14 md:py-20">
      <div className="mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-10 px-6 md:grid-cols-[1fr_1.2fr] md:gap-14">
        <div className="relative mx-auto w-full max-w-sm">
          <div className="absolute -inset-6 -z-10 rounded-[2.5rem] bg-emerald-100/60 blur-2xl" />
          <Image
            src="/woman.png"
            alt="Wave Equb app preview"
            width={900}
            height={1200}
            className="h-[500px]  w-[500px] scale-x-[-1] drop-shadow-2xl"
          />
        </div>

        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-emerald-950/70">
            About the App
          </p>
          <h2 className="mt-3 text-balance text-4xl font-extrabold tracking-tight text-emerald-950 md:text-5xl">
            Wave Equb
          </h2>
          <div className="mt-6 space-y-4 text-sm leading-7 text-emerald-950/70">
            <p>
              Wave Equb modernizes the traditional equb system, making it
              easier, clearer, and faster to use. Users can save money together
              in a structured and secure manner using mobile technology—without
              confusion or risk.
            </p>
            <p>
              With Wave Equb, users can effortlessly create or join Equb groups,
              set contribution amounts and schedules, and manage everything in
              one place. The platform enables fully cashless transactions that
              are processed digitally, ensuring safety, accuracy, and
              convenience.
            </p>
            <p>
              By bridging tradition and technology, Wave Equb provides a
              smarter, safer, and more reliable way to save—anytime, anywhere.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

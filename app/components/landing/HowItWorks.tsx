import Image from "next/image";

const steps = [
  {
    title: "Download the App",
    lines: [
      "Get the Wave Equb app and create your account in minutes.",
      "Quick setup and secure access.",
    ],
  },
  {
    title: "Join or Create an Equb",
    lines: [
      "Start your own group or join an existing one.",
      "Set contribution amounts and schedules.",
    ],
  },
  {
    title: "Make Contributions",
    lines: [
      "Pay your share securely through the app.",
      "Get reminders so you never miss a payment.",
    ],
  },
  {
    title: "Track & Get Paid",
    lines: [
      "Monitor progress in real-time and receive your payout.",
      "through our fair system.",
    ],
  },
] as const;

export function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="relative z-0 -mt-16 w-full overflow-hidden bg-[#f4ffe6] pb-14 pt-14 md:-mt-20 md:pb-20 md:pt-20"
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(700px_circle_at_36%_52%,rgba(22,101,52,0.08),transparent_60%)]" />
      <div className="mx-auto grid w-full  grid-cols-1 items-center gap-10 px-6 md:grid-cols-2 md:gap-14">
        <div className="relative mx-auto -mt-6 h-[700px] w-full  md:-mt-8  ">
          <div className="absolute left-4 top-10 w-[100%] h-full w-full -rotate-2">
            <Image
              src="/double phone.png"
              alt="Wave Equb app left screen"
              width={900}
              height={1800}
              className="h-full w-full drop-shadow-2xl"
            />
          </div>
        </div>

        <div className="relative">
          <p className="text-[11px] font-medium text-emerald-950/70">
            How it Works
          </p>
          <h2 className="mt-2 max-w-xl text-balance text-4xl font-extrabold leading-[1.08] tracking-tight text-emerald-900 md:text-5xl">
            Start saving with confidence in just a few simple steps.
          </h2>

          <ol className="mt-8 space-y-7">
            {steps.map((step, idx) => (
              <li key={step.title} className="grid grid-cols-[22px_1fr] gap-4">
                <div className="relative flex justify-center">
                  <span className="mt-1 h-3 w-3 rounded-full bg-emerald-800" />
                  {idx !== steps.length - 1 ? (
                    <span className="absolute top-5 h-full w-px border-l border-dashed border-emerald-800/50" />
                  ) : null}
                </div>
                <div>
                  <h3 className="text-3xl font-bold leading-tight text-emerald-950 sm:text-[38px]">
                    {step.title}
                  </h3>
                  <p className="mt-1 text-sm leading-6 text-emerald-950/80">
                    {step.lines[0]}
                  </p>
                  <p className="text-sm leading-6 text-emerald-950/80">
                    {step.lines[1]}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

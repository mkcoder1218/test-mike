import Image from "next/image";

export function WhyChoose() {
  return (
    <section className="w-full bg-[#f4ffe6] py-14 md:py-20">
      <div className="mx-auto w-full max-w-6xl px-6">
        <h2 className="text-balance text-3xl font-extrabold tracking-tight text-emerald-950 md:text-4xl">
          Why Choose Wave Equb
        </h2>

        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
          <div className="relative max-h-[500px] overflow-hidden rounded-2xl bg-[radial-gradient(900px_circle_at_20%_20%,rgba(163,230,53,0.55),transparent_50%),linear-gradient(to_bottom_right,#84cc16,#166534)] p-7 text-white">
            <p className="text-xs font-semibold uppercase tracking-wider text-white/80">
              You only need one app
            </p>
            <h3 className="mt-3 text-3xl font-extrabold leading-tight">
              Save smarter with a trusted digital Equb.
            </h3>
            <div className="mt-8 overflow-hidden rounded-2xl bg-white/10 ring-1 ring-white/15">
              <Image
                src="/muslim.png"
                alt="Wave Equb user"
                width={900}
                height={1200}
                className="h-auto w-full drop-shadow-2xl"
              />
            </div>
          </div>

          <div className="relative max-h-[500px] overflow-hidden rounded-2xl bg-emerald-900 p-7 text-white">
            <p className="text-xs font-semibold uppercase tracking-wider text-white/80">
              Simple control
            </p>
            <h3 className="mt-3 text-3xl font-extrabold leading-tight">
              Easily manage your Equb with reliability.
            </h3>
            <div className="mt-8 overflow-hidden rounded-2xl bg-white/10 ring-1 ring-white/15">
              <Image
                src="/phoneFront2.png"
                alt="Equb details preview"
                width={900}
                height={1200}
                className="h-auto w-full drop-shadow-2xl"
              />
            </div>
          </div>
        </div>

        <div className="relative mt-6 overflow-hidden rounded-2xl bg-[linear-gradient(to_bottom,#f7ffe8,#f4ffe6)] shadow-sm ring-1 ring-emerald-950/15">
          <div className="grid grid-cols-1 gap-8 p-6 md:grid-cols-[1fr_360px] md:items-end md:p-8">
            <div>
              <div className="flex items-center gap-5 text-emerald-900">
                <IconDollar />
                <IconGrid />
                <IconSliders />
                <IconTrendUp />
              </div>
              <h3 className="mt-12 text-2xl font-extrabold tracking-tight text-emerald-950">
                Save Anytime, Anywhere
              </h3>
              <p className="mt-2 max-w-xl text-sm leading-6 text-emerald-950/70">
                Stay connected to your Equb wherever you are, without limits.
              </p>
            </div>

            <div className="relative h-48 w-full md:h-60">
              <Image
                src="/woman.png"
                alt="Wave Equb user"
                fill
                className="object-contain object-right-bottom"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function IconDollar() {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path d="M12 2V22" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <path
        d="M16 6.5C16 5.12 14.21 4 12 4C9.79 4 8 5.12 8 6.5C8 7.88 9.79 9 12 9C14.21 9 16 10.12 16 11.5C16 12.88 14.21 14 12 14C9.79 14 8 12.88 8 11.5"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

function IconGrid() {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M4 4H10V10H4V4ZM14 4H20V10H14V4ZM4 14H10V20H4V14ZM14 14H20V20H14V14Z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function IconSliders() {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M6 4V20M18 4V20M12 4V20"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M6 9H10M12 15H16M18 7H14"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

function IconTrendUp() {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M4 16L9.5 10.5L13 14L20 7"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M14 7H20V13"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}


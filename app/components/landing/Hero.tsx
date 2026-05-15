export function Hero() {
  return (
    <section className="w-full">
      <div className="mx-auto flex w-full max-w-6xl flex-col items-center px-6 pt-10 text-center md:pt-16">
        <h1 className="text-balance text-4xl font-semi-bold tracking-tight text-emerald-950 sm:text-5xl md:text-6xl">
          Transforming Equb For The Digital Age
        </h1>
        <p className="mt-5 max-w-2xl text-pretty text-sm font-medium leading-6 text-emerald-950/70 sm:text-base">
          Save Together, Access Funds Easily, And Manage Your Equb Anytime,
          Anywhere With Wave.
        </p>

        <div className="mt-6 flex items-center justify-center">
          <a
            href="#download"
            className="group inline-flex h-11 items-center gap-3 rounded-xl bg-emerald-900 px-5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-emerald-950"
          >
            Get the App
            <span className="grid h-7 w-7 place-items-center rounded-lg bg-white/15 transition-colors group-hover:bg-white/20">
              <span aria-hidden className="text-base leading-none">
                →
              </span>
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}

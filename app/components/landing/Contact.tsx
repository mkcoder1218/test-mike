export function Contact() {
  return (
    <section id="contact" className="w-full bg-[#f4ffe6] py-14 md:py-20">
      <div className="mx-auto grid w-full max-w-6xl grid-cols-1 gap-10 px-6 md:grid-cols-2 md:gap-14">
        <div>
          <h2 className="text-balance text-3xl font-extrabold tracking-tight text-emerald-950 md:text-4xl">
            Let’s Talk
          </h2>
          <p className="mt-3 max-w-md text-sm leading-6 text-emerald-950/70">
            Have questions, feedback, or want to get started? Our team is here to
            assist you.
          </p>

          <div className="mt-8 space-y-6 text-sm">
            <div>
              <p className="font-bold text-emerald-950">Email</p>
              <p className="mt-1 text-emerald-950/70">
                waveforfinance01@gmail.com
              </p>
            </div>
            <div>
              <p className="font-bold text-emerald-950">Socials</p>
              <div className="mt-2 flex flex-col gap-1 text-emerald-950/70">
                <a className="hover:text-emerald-950" href="#">
                  Instagram
                </a>
                <a className="hover:text-emerald-950" href="#">
                  Twitter
                </a>
                <a className="hover:text-emerald-950" href="#">
                  Facebook
                </a>
              </div>
            </div>
          </div>
        </div>

        <form className="rounded-2xl bg-white/60 p-6 shadow-sm ring-1 ring-emerald-950/10 md:p-8">
          <label className="block text-xs font-semibold text-emerald-950/70">
            Name
            <input
              className="mt-2 h-11 w-full rounded-lg bg-white px-4 text-sm text-emerald-950 shadow-sm ring-1 ring-emerald-950/10 placeholder:text-emerald-950/40 focus:outline-none focus:ring-2 focus:ring-emerald-400"
              name="name"
            />
          </label>
          <label className="mt-5 block text-xs font-semibold text-emerald-950/70">
            Email
            <input
              className="mt-2 h-11 w-full rounded-lg bg-white px-4 text-sm text-emerald-950 shadow-sm ring-1 ring-emerald-950/10 placeholder:text-emerald-950/40 focus:outline-none focus:ring-2 focus:ring-emerald-400"
              name="email"
              type="email"
            />
          </label>
          <label className="mt-5 block text-xs font-semibold text-emerald-950/70">
            Message
            <textarea
              className="mt-2 min-h-32 w-full resize-none rounded-lg bg-white px-4 py-3 text-sm text-emerald-950 shadow-sm ring-1 ring-emerald-950/10 placeholder:text-emerald-950/40 focus:outline-none focus:ring-2 focus:ring-emerald-400"
              name="message"
            />
          </label>

          <button
            type="button"
            className="mt-6 inline-flex h-11 w-full items-center justify-center rounded-lg bg-emerald-900 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-emerald-950"
          >
            Submit
          </button>
        </form>
      </div>
    </section>
  );
}


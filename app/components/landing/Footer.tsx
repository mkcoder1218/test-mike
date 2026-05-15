import Image from "next/image";

export function Footer() {
  return (
    <footer className="w-full bg-neutral-900 text-neutral-200">
      <div className="mx-auto grid w-full max-w-6xl grid-cols-1 gap-10 px-6 py-12 md:grid-cols-3">
        <div>
          <div className="relative h-8 w-28">
            <Image src="/logo.png" alt="Wave" fill className="object-contain" />
          </div>
          <p className="mt-4 max-w-xs text-sm leading-6 text-neutral-300">
            Discover a smarter way to save together. Scan and join your Equb,
            manage contributions, and enjoy secure, transparent group saving.
          </p>
          <p className="mt-6 text-xs text-neutral-400">
            © {new Date().getFullYear()} Wave Equb. All rights reserved.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-10 text-sm">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-neutral-400">
              Menu
            </p>
            <div className="mt-4 flex flex-col gap-2 text-neutral-300">
              <a href="#about" className="hover:text-white">
                About
              </a>
              <a href="#how-it-works" className="hover:text-white">
                How it works
              </a>
              <a href="#features" className="hover:text-white">
                Features
              </a>
            </div>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-neutral-400">
              Social
            </p>
            <div className="mt-4 flex flex-col gap-2 text-neutral-300">
              <a href="#" className="hover:text-white">
                Telegram
              </a>
              <a href="#" className="hover:text-white">
                Instagram
              </a>
              <a href="#" className="hover:text-white">
                TikTok
              </a>
              <a href="#" className="hover:text-white">
                Facebook
              </a>
            </div>
          </div>
        </div>

        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-neutral-400">
            Contact info
          </p>
          <div className="mt-4 space-y-2 text-sm text-neutral-300">
            <p>+251 912 252 254</p>
            <p>Addis Ababa, Ethiopia</p>
            <p>info@waveequb.com</p>
          </div>
          <a
            href="#contact"
            className="mt-6 inline-flex h-10 items-center justify-center gap-2 rounded-lg bg-emerald-900 px-4 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-emerald-950"
          >
            Contact Us <span aria-hidden>↗</span>
          </a>
        </div>
      </div>
    </footer>
  );
}


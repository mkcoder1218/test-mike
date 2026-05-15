"use client";

import PhoneFrame from "./PhoneFrame";
import PaymentScreen from "./PaymentScreen";
import EqubManagementScreen from "./EqubmanagementScreen";
import AccountScreen from "./AccountScreen";

export function FeatureStrip() {
  return (
    <section className="relative mx-auto w-full max-w-7xl overflow-hidden pb-24 pt-10 md:pb-28">
      <div className="mx-4 lg:mx-8">
        <div className="relative flex min-h-[420px] max-h-[420px] flex-col items-center overflow-hidden rounded-3xl bg-emerald-950 md:min-h-[460px]">
          <div className="pointer-events-none absolute inset-0 opacity-40 mix-blend-overlay [background:radial-gradient(800px_circle_at_55%_35%,rgba(163,230,53,0.35),transparent_60%),radial-gradient(700px_circle_at_25%_55%,rgba(34,197,94,0.28),transparent_62%)]" />

          {/* Ripple circles (pure CSS via globals, if present) */}
          {[...Array(5)].map((_, i) => (
            <div
              // eslint-disable-next-line react/no-array-index-key
              key={i}
              className="ripple-circle pointer-events-none"
              style={{
                width: `${(i + 1) * 300}px`,
                height: `${(i + 1) * 300}px`,
                opacity: 0.15 - i * 0.02,
              }}
            />
          ))}

          <div className="absolute left-0 right-0 top-8 z-30 text-center md:top-10">
            <h2 className="px-6 text-3xl font-bold tracking-tight text-lime-300 md:text-5xl">
              Digital Equb, Zero Cash Risk
            </h2>
          </div>
        </div>
      </div>

      <div className="relative z-20 mx-auto -mt-[190px] max-w-6xl px-4 lg:px-6 md:-mt-[210px]">
        <div className="grid grid-cols-1 items-start gap-8 md:grid-cols-3">
          <div className="flex h-full flex-col items-center rounded-3xl border border-white/50 bg-white p-8 text-center shadow-2xl backdrop-blur-sm">
            <div className="mb-10">
              <h3 className="mb-3 px-8 text-xl font-bold leading-tight text-emerald-900">
                Secure Cashless Equb Transactions
              </h3>
              <p className="px-6 text-sm leading-relaxed text-slate-500">
                Send and receive Equb payments safely - no cash, no risk.
              </p>
            </div>
            <div className="origin-top scale-90 lg:scale-100">
              <PhoneFrame>
                <PaymentScreen />
              </PhoneFrame>
            </div>
          </div>

          <div className="flex h-full flex-col items-center rounded-3xl border border-white/50 bg-white p-8 text-center shadow-2xl backdrop-blur-sm md:scale-105">
            <div className="mb-10 origin-top scale-90 lg:scale-100">
              <PhoneFrame>
                <EqubManagementScreen />
              </PhoneFrame>
            </div>
            <div className="mt-2">
              <h3 className="mb-3 px-8 text-xl font-bold leading-tight text-emerald-900">
                Easy Equb Creation &amp; Management
              </h3>
              <p className="px-6 text-sm leading-relaxed text-slate-500">
                Create or join Equb groups and manage everything in one place.
              </p>
            </div>
          </div>

          <div className="flex h-full flex-col items-center rounded-3xl border border-white/50 bg-white p-8 text-center shadow-2xl backdrop-blur-sm">
            <div className="mb-10">
              <h3 className="mb-3 px-8 text-xl font-bold leading-tight text-emerald-900">
                Smart Automated Contributions
              </h3>
              <p className="px-6 text-sm leading-relaxed text-slate-500">
                Stay on track with scheduled payments and instant reminders.
              </p>
            </div>
            <div className="origin-top scale-90 lg:scale-100">
              <PhoneFrame>
                <AccountScreen />
              </PhoneFrame>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

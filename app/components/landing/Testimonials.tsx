"use client";

import { useMemo, useState } from "react";

type Testimonial = {
  quote: string;
  name: string;
  subtitle: string;
};

const testimonials: Testimonial[] = [
  {
    quote:
      "I’ve been using Wave Equb for a few months now, and it’s completely changed how I save. The platform is user‑friendly, and contributions are always quick and secure.",
    name: "Carl Rowan",
    subtitle: "Agent’s Inc",
  },
  {
    quote:
      "The reminders and schedules keep our group consistent. Payouts are clear and everything is tracked in one place—super convenient.",
    name: "Meron T.",
    subtitle: "Community Member",
  },
  {
    quote:
      "Joining an Equb used to be messy. Now it’s simple, transparent, and cashless. Highly recommend to anyone saving with friends or family.",
    name: "Dawit K.",
    subtitle: "Small Business Owner",
  },
];

export function Testimonials() {
  const [index, setIndex] = useState(0);
  const current = testimonials[index];

  const hasPrev = index > 0;
  const hasNext = index < testimonials.length - 1;

  const left = useMemo(() => testimonials[index - 1], [index]);
  const right = useMemo(() => testimonials[index + 1], [index]);

  return (
    <section className="w-full bg-[#f4ffe6] py-14 md:py-20">
      <div className="mx-auto w-full max-w-6xl px-6">
        <h2 className="text-center text-balance text-3xl font-extrabold tracking-tight text-emerald-950 md:text-4xl">
          What Our Customers Are Saying
        </h2>

        <div className="mt-10 grid grid-cols-1 items-stretch gap-6 md:grid-cols-3">
          <TestimonialCard muted hiddenOnMobile testimonial={left} />

          <div className="relative overflow-hidden rounded-2xl bg-lime-200/60 p-8 shadow-sm ring-1 ring-emerald-950/10">
            <p className="text-sm leading-7 text-emerald-950/80">
              “{current.quote}”
            </p>
            <div className="mt-6">
              <p className="text-sm font-bold text-emerald-950">{current.name}</p>
              <p className="text-xs text-emerald-950/70">{current.subtitle}</p>
            </div>

            <div className="mt-8 flex items-center justify-center gap-4">
              <button
                type="button"
                disabled={!hasPrev}
                onClick={() => setIndex((v) => Math.max(0, v - 1))}
                className="grid h-10 w-10 place-items-center rounded-full bg-white/70 text-emerald-950 shadow-sm ring-1 ring-emerald-950/10 transition enabled:hover:bg-white disabled:opacity-40"
                aria-label="Previous testimonial"
              >
                ←
              </button>
              <button
                type="button"
                disabled={!hasNext}
                onClick={() =>
                  setIndex((v) => Math.min(testimonials.length - 1, v + 1))
                }
                className="grid h-10 w-10 place-items-center rounded-full bg-white/70 text-emerald-950 shadow-sm ring-1 ring-emerald-950/10 transition enabled:hover:bg-white disabled:opacity-40"
                aria-label="Next testimonial"
              >
                →
              </button>
            </div>
          </div>

          <TestimonialCard muted hiddenOnMobile testimonial={right} />
        </div>
      </div>
    </section>
  );
}

function TestimonialCard({
  testimonial,
  muted,
  hiddenOnMobile,
}: {
  testimonial?: Testimonial;
  muted?: boolean;
  hiddenOnMobile?: boolean;
}) {
  return (
    <div
      className={[
        "rounded-2xl p-8 shadow-sm ring-1 ring-emerald-950/10",
        muted ? "bg-white/40 text-emerald-950/60" : "bg-white/70",
        hiddenOnMobile ? "hidden md:block" : "",
      ].join(" ")}
    >
      {testimonial ? (
        <>
          <p className="text-sm leading-7">“{testimonial.quote}”</p>
          <div className="mt-6">
            <p className="text-sm font-bold text-emerald-950/80">
              {testimonial.name}
            </p>
            <p className="text-xs text-emerald-950/60">{testimonial.subtitle}</p>
          </div>
        </>
      ) : null}
    </div>
  );
}


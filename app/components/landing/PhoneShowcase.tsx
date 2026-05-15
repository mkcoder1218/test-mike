import Image from "next/image";

export function PhoneShowcase() {
  return (
    <section className="relative z-0 w-full pb-0 pt-8 md:pt-5 -mb-24 md:-mb-32">
      <div className="mx-auto w-full max-w-7xl px-6">
        <div className="relative mx-auto mt-2 h-[380px] w-full  sm:h-[440px] md:h-[600px]">
          <div className="absolute left-0 top-10 z-10  w-[74%] -translate-x-[-70%]  sm:block md:-top-42 md:w-[150%] md:-translate-x-[-5%]">
            <Image
              src="/phoneright.png"
              alt="App screenshot left"
              width={900}
              height={1800}
              className="h-auto w-full drop-shadow-2xl"
              priority
            />
          </div>

          <div className="absolute left-1/2 top-0 z-20 w-[62%] -translate-x-1/2 md:w-[40%]">
            <Image
              src="/Phone Front.png"
              alt="App screenshot center"
              width={900}
              height={1200}
              className="h-auto w-full drop-shadow-2xl"
              priority
            />
          </div>

          <div className="absolute right-0 top-10 z-10  w-[74%] translate-x-[-70%] sm:block md:-top-42 md:w-[150%] md:h-[300px] md:translate-x-[-5%]">
            <Image
              src="/phonr left.png"
              alt="App screenshot right"
              width={1000}
              height={1500}
              className="h-auto w-full drop-shadow-2xl"
              priority
            />
          </div>
        </div>
      </div>
    </section>
  );
}

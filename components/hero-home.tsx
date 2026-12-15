import Link from "next/link";

export default function HeroHome() {
  return (
    <section className="relative">
      <div className="pointer-events-none absolute bottom-0 left-1/2 -z-1 -translate-x-1/2" aria-hidden="true">
        <svg width="1360" height="578" viewBox="0 0 1360 578" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient x1="50%" y1="0%" x2="50%" y2="100%" id="illustration-01">
              <stop stopColor="#FFF" offset="0%" />
              <stop stopColor="#EAEAEA" offset="77.402%" />
              <stop stopColor="#DFDFDF" offset="100%" />
            </linearGradient>
          </defs>
          <g fill="url(#illustration-01)" fillRule="evenodd">
            <circle cx="1232" cy="128" r="128" />
            <circle cx="155" cy="443" r="64" />
          </g>
        </svg>
      </div>

      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="pt-32 pb-12 md:pt-32 md:pb-20">
          <div className="pb-12 text-center md:pb-16">
            <h1
              className="leading-tighter mb-4 text-5xl font-extrabold tracking-tighter md:text-6xl"
              data-aos="zoom-y-out"
            >
              Leveraging Technology to Build a{" "}
              <span className="bg-linear-to-r/srgb from-blue-500 to-teal-400 bg-clip-text text-transparent">
                Better World
              </span>
            </h1>

            <div className="mx-auto max-w-3xl">
              <p
                className="mt-12 mb-12 font-mono text-2xl text-gray-600 md:text-3xl"
                data-aos="zoom-y-out"
                data-aos-delay="150"
              >
                I'm <span className="font-semibold">Guido Santillan</span>, a <span>software developer</span> and{" "}
                <span>mechatronics engineer</span> in <span className="font-semibold">Berlin</span>, building AI
                products.
              </p>

              <div
                className="mx-auto max-w-xs sm:flex sm:max-w-none sm:justify-center"
                data-aos="zoom-y-out"
                data-aos-delay="300"
              >
                <div>
                  <Link
                    className="btn mb-4 w-full bg-blue-600 text-white hover:bg-blue-700 sm:mb-0 sm:w-auto"
                    href="/contact"
                  >
                    Reach out!
                  </Link>
                </div>
                <div>
                  <a className="btn w-full bg-gray-900 text-white hover:bg-gray-800 sm:ml-4 sm:w-auto" href="#about-me">
                    Learn more
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

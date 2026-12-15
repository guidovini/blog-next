import Link from "next/link";

export default function Cta() {
  return (
    <section>
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="pb-12 md:pb-20">
          <div className="rounded-sm bg-blue-600 px-8 py-10 shadow-2xl md:px-12 md:py-16" data-aos="zoom-y-out">
            <div className="flex flex-col items-center justify-between lg:flex-row">
              <div className="mb-6 text-center lg:mr-16 lg:mb-0 lg:text-left">
                <h3 className="h3 mb-4 text-white">Wanna talk?</h3>
                <p className="text-lg text-white opacity-75">
                  Contact me directly. Send your email to <span className="font-bold">info</span> at{" "}
                  <span className="font-bold">guidosantillan.com</span>
                </p>
              </div>

              <div>
                <Link className="btn bg-linear-to-r/srgb from-blue-100 to-white text-blue-600" href="/contact">
                  Say hi :)
                </Link>
              </div>
            </div>
            <p className="mt-8 text-center text-lg text-white">
              <span className="opacity-75">In Berlin? Happy to grab a coffee</span> ☕
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

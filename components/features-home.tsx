export default function FeaturesHome() {
  return (
    <section className="relative">
      <div className="pointer-events-none absolute inset-0 bg-gray-100" aria-hidden="true" id="about-me"></div>
      <div className="absolute right-0 left-0 m-auto h-20 w-px -translate-y-1/2 bg-gray-200 p-px"></div>

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <div className="pt-12 md:pt-20">
          <div className="mx-auto max-w-3xl pb-12 text-left md:pb-24">
            <h2 className="h2 mb-4">About Me</h2>
            <p className="mb-8 text-xl text-gray-600">
              I started as a <strong>mechatronics engineer</strong>. A scholarship brought me to Germany for my thesis,
              testing vehicle models in real time on simulated hardware. Software won me over, and I've been building
              production React and TypeScript apps for <strong>more than six years</strong> since.
            </p>

            <p className="mb-8 text-xl text-gray-600">
              At InstaDeep, a <strong>BioNTech</strong> company, I build the web apps of its AI products for biology,
              together with backend and ML engineers. Crop scientists at some of the world's largest agricultural
              biotech companies use one of them to design DNA before it reaches the lab. Another lets researchers run a
              protein-identification model without code or GPUs.
            </p>

            <p className="mb-8 text-xl text-gray-600">
              I build features end to end with <strong>coding agents</strong>, along with the tests and checks that let
              that code ship.
            </p>

            <p className="text-center text-2xl text-gray-600">i ❤️ [🏁🏎️][🎮][🍿🎬][🎧][📖]</p>
          </div>
        </div>
      </div>
    </section>
  );
}

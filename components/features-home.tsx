export default function FeaturesHome() {
  return (
    <section className="relative">
      <div className="pointer-events-none absolute inset-0 bg-gray-100" aria-hidden="true" id="about-me"></div>
      <div className="absolute right-0 left-0 m-auto h-20 w-px -translate-y-1/2 bg-gray-200 p-px"></div>

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <div className="pt-12 md:pt-20">
          <div className="mx-auto max-w-3xl pb-12 text-left md:pb-24">
            <h1 className="h2 mb-4">About Me</h1>
            <p className="mb-8 text-xl text-gray-600">
              I am a skilled and highly adaptable software developer with over <strong>5+ YOE</strong> in Germany's tech
              scene, specializing in <strong>frontend</strong> development. Proficient in building robust and scalable
              web applications with modern technologies.
            </p>

            <p className="mb-8 text-xl text-gray-600">
              Actively seeking opportunities to expand my expertise in the tech industry in order to help develop
              world-changing solutions.
            </p>

            <p className="text-center text-2xl text-gray-600">i ❤️ [🏁🏎️][🎮][🍿🎬][🎧][📖]</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function FeaturesSkills() {
  return (
    <section className="relative">
      <div className="pointer-events-none absolute inset-0 mb-16 bg-white" aria-hidden="true"></div>
      <div className="absolute right-0 left-0 m-auto h-20 w-px -translate-y-1/2 bg-gray-200 p-px"></div>

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <div className="pt-12 md:pt-24">
          <div className="mx-auto max-w-3xl pb-12 text-right md:pb-16">
            <h1 className="h2 mb-4">My Tech Stack</h1>
            <p className="mb-8 text-2xl text-gray-600">
              <span className="text-react">React.js</span>, <span className="text-ts">Typescript</span>,{" "}
              <span className="text-gql">GraphQL</span>, <span className="text-next">Next.js</span>
            </p>

            <span>Supporting the React ecosystem</span>
            <p className="mb-8 text-xl text-gray-600">
              Redux, React Router, styled-components, Storybook, TanStack Query, Apollo Client, AgGrid, i18n,
              OpenLayers, Formik, Relay, Bootstrap, Zustand, Tailwind CSS
            </p>

            <span>Additional tools</span>
            <p className="mb-8 text-xl text-gray-600">
              React Native, Docker, Git, CI/CD, Jest, Testing Library, Playwright
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

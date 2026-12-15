const groups = [
  { label: "Frontend and testing", items: ["Tailwind CSS", "TanStack Query", "Storybook", "Vitest", "Playwright"] },
  { label: "APIs", items: ["REST", "OpenAPI", "WebSockets", "GraphQL"] },
  { label: "AI", items: ["LLM APIs", "Vercel AI SDK", "MCP", "Claude Code"] },
];

export default function FeaturesSkills() {
  return (
    <section className="relative">
      <div className="pointer-events-none absolute inset-0 mb-16 bg-white" aria-hidden="true"></div>
      <div className="absolute right-0 left-0 m-auto h-20 w-px -translate-y-1/2 bg-gray-200 p-px"></div>

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <div className="pt-12 md:pt-24">
          <div className="mx-auto max-w-3xl pb-12 text-right md:pb-16">
            <h2 className="h2 mb-4">My Tech Stack</h2>
            <p className="mb-10 text-3xl text-gray-600 md:text-4xl">
              <span className="text-react">React</span>, <span className="text-ts">TypeScript</span>,{" "}
              <span className="text-next">Next.js</span>
            </p>

            <dl className="space-y-6">
              {groups.map((group) => (
                <div key={group.label}>
                  <dt className="mb-2 text-sm font-semibold tracking-wider text-gray-500 uppercase">{group.label}</dt>
                  <dd className="flex flex-wrap justify-end gap-2">
                    {group.items.map((item) => (
                      <span
                        key={item}
                        className="rounded-full border border-gray-200 bg-gray-50 px-3 py-1 text-base text-gray-700"
                      >
                        {item}
                      </span>
                    ))}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}

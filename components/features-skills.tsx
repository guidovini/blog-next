import {
  siClaude,
  siGraphql,
  siModelcontextprotocol,
  siNextdotjs,
  siOpenapiinitiative,
  siReact,
  siReactquery,
  siStorybook,
  siTailwindcss,
  siTypescript,
  siVercel,
  siVitest,
} from "simple-icons";

// Simple Icons has no logo for these, so they get plain glyphs drawn on the same 24px grid.
const glyphs = {
  rest: "M7 7h10V4l5 5-5 5v-3H7zM17 17H7v3l-5-5 5-5v3h10z",
  websockets: "M9 2h2v5h2V2h2v5h2v4a5 5 0 01-4 4.9V22h-2v-6.1A5 5 0 017 11V7h2z",
  llm: "M12 2l2.4 7.6L22 12l-7.6 2.4L12 22l-2.4-7.6L2 12l7.6-2.4z",
  check: "M12 2a10 10 0 100 20 10 10 0 000-20zm-1.5 14.5l-4-4 1.4-1.4 2.6 2.6 5.6-5.6 1.4 1.4z",
};

const groups = [
  {
    label: "Frontend and testing",
    items: [
      { name: "Tailwind CSS", path: siTailwindcss.path },
      { name: "TanStack Query", path: siReactquery.path },
      { name: "Storybook", path: siStorybook.path },
      { name: "Vitest", path: siVitest.path },
      { name: "Playwright", path: glyphs.check },
    ],
  },
  {
    label: "APIs",
    items: [
      { name: "REST", path: glyphs.rest },
      { name: "OpenAPI", path: siOpenapiinitiative.path },
      { name: "WebSockets", path: glyphs.websockets },
      { name: "GraphQL", path: siGraphql.path },
    ],
  },
  {
    label: "AI",
    items: [
      { name: "LLM APIs", path: glyphs.llm },
      { name: "Vercel AI SDK", path: siVercel.path },
      { name: "MCP", path: siModelcontextprotocol.path },
      { name: "Claude Code", path: siClaude.path },
    ],
  },
];

function Icon({ path, className }: { path: string; className: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d={path} />
    </svg>
  );
}

export default function FeaturesSkills() {
  return (
    <section className="relative">
      <div className="pointer-events-none absolute inset-0 mb-16 bg-white" aria-hidden="true"></div>
      <div className="absolute right-0 left-0 m-auto h-20 w-px -translate-y-1/2 bg-gray-200 p-px"></div>

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <div className="pt-12 md:pt-24">
          <div className="mx-auto max-w-3xl pb-12 text-right md:pb-16">
            <h2 className="h2 mb-4">My Tech Stack</h2>
            <p className="mb-8 flex flex-wrap justify-end gap-x-6 gap-y-2 text-2xl text-gray-600">
              <span className="text-react inline-flex items-center gap-2">
                <Icon path={siReact.path} className="h-6 w-6" />
                React
              </span>
              <span className="text-ts inline-flex items-center gap-2">
                <Icon path={siTypescript.path} className="h-6 w-6 text-[#3178C6]" />
                TypeScript
              </span>
              <span className="text-next inline-flex items-center gap-2">
                <Icon path={siNextdotjs.path} className="h-6 w-6" />
                Next.js
              </span>
            </p>

            {groups.map((group) => (
              <div key={group.label}>
                <span>{group.label}</span>
                <p className="mt-1 mb-8 flex flex-wrap justify-end gap-x-5 gap-y-1 text-xl text-gray-600">
                  {group.items.map((item) => (
                    <span key={item.name} className="inline-flex items-center gap-1.5">
                      <Icon path={item.path} className="h-4 w-4 text-gray-400" />
                      {item.name}
                    </span>
                  ))}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

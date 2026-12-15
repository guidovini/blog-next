const tools = [
  {
    name: "cockpit",
    text: "a terminal workspace for running several Claude Code agents side by side, showing which one is working, waiting for review or idle.",
  },
  {
    name: "wt",
    text: "lets several agents work on the same project at once, each in its own copy of the code, without stepping on each other.",
  },
  {
    name: "autocommit",
    text: "writes my commit messages with a small model that runs on my laptop: free, offline, and no code leaves the machine.",
  },
];

export default function FeaturesTools() {
  return (
    <section className="relative">
      <div className="absolute right-0 left-0 m-auto h-20 w-px -translate-y-1/2 bg-gray-200 p-px"></div>

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <div className="pt-12 md:pt-20">
          <div className="mx-auto max-w-3xl pb-12 text-right md:pb-16">
            <h2 className="h2 mb-4">Tools I Built for Myself</h2>
            {tools.map((tool) => (
              <p key={tool.name} className="mb-6 text-xl text-gray-600">
                <span className="font-bold text-gray-900">{tool.name}</span> — {tool.text}
              </p>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
